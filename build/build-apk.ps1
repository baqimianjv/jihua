param(
  [string]$OutApk,
  [string]$StorePass = 'jobplan2026',
  [string]$KeyAlias = 'jobplan'
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$sourceApp = Join-Path $root 'app'
$sourceAndroid = Join-Path $root 'android'
$sdkDir = Join-Path $PSScriptRoot 'sdk'
$platformJar = Join-Path $sdkDir 'platform\android-36\android.jar'
$bt = Join-Path $sdkDir 'buildtools\android-14'
$keystore = Join-Path $root '签名证书\job-plan.keystore'

if (-not $OutApk) { $OutApk = Join-Path $root '求职计划-v1.1.0.apk' }
$OutApk = [System.IO.Path]::GetFullPath($OutApk)

if (-not (Test-Path $platformJar)) { throw "Missing $platformJar" }
if (-not (Test-Path (Join-Path $bt 'aapt2.exe'))) { throw "Missing build-tools at $bt" }

$javaExe = (Get-Command java -ErrorAction SilentlyContinue)
if (-not $javaExe) { throw 'java.exe not found in PATH' }
$env:JAVA_HOME = Split-Path (Split-Path $javaExe.Source -Parent) -Parent

# aapt2 on Windows cannot open paths containing Chinese characters,
# so stage all sources in an ASCII-only temp directory.
$stage = Join-Path $env:TEMP 'zzx-plan-apk-build'
if (Test-Path $stage) { Remove-Item -Recurse -Force $stage }
New-Item -ItemType Directory -Force $stage | Out-Null

$appDir = Join-Path $stage 'app'
$androidDir = Join-Path $stage 'android'
Copy-Item $sourceApp $appDir -Recurse
Copy-Item $sourceAndroid $androidDir -Recurse
$platformJarAscii = Join-Path $stage 'android.jar'
Copy-Item $platformJar $platformJarAscii -Force
$platformJar = $platformJarAscii

$work = Join-Path $stage 'work'
New-Item -ItemType Directory -Force $work | Out-Null
$classesDir = Join-Path $work 'classes'
$dexDir = Join-Path $work 'dex'
New-Item -ItemType Directory -Force $classesDir, $dexDir | Out-Null

$resZip = Join-Path $work 'resources.zip'
$unsigned = Join-Path $work 'unsigned.apk'
$aligned = Join-Path $work 'aligned.apk'
$signedTemp = Join-Path $stage 'app-release.apk'
$signKeystore = Join-Path $stage 'job-plan.keystore'

function Assert-Ok([string]$what) {
  if ($LASTEXITCODE -ne 0) { throw "$what failed with exit code $LASTEXITCODE" }
}

Write-Host '[1/7] aapt2 compile resources'
& (Join-Path $bt 'aapt2.exe') compile --dir (Join-Path $androidDir 'res') -o $resZip
Assert-Ok 'aapt2 compile'

Write-Host '[2/7] aapt2 link'
& (Join-Path $bt 'aapt2.exe') link `
  -o $unsigned `
  -I $platformJar `
  --manifest (Join-Path $androidDir 'AndroidManifest.xml') `
  --min-sdk-version 24 `
  --target-sdk-version 34 `
  --version-code 2 `
  --version-name '1.1.0' `
  --auto-add-overlay `
  $resZip
Assert-Ok 'aapt2 link'

Write-Host '[3/7] javac'
$javaFiles = @(Get-ChildItem (Join-Path $androidDir 'src') -Recurse -Filter '*.java' | ForEach-Object { $_.FullName })
& javac -encoding UTF-8 -source 8 -target 8 -Xlint:-options -classpath $platformJar -d $classesDir $javaFiles
Assert-Ok 'javac'

Write-Host '[4/7] d8'
$classFiles = @(Get-ChildItem $classesDir -Recurse -Filter '*.class' | ForEach-Object { $_.FullName })
& (Join-Path $bt 'd8.bat') --release --min-api 24 --lib $platformJar --output $dexDir $classFiles
Assert-Ok 'd8'

Write-Host '[5/7] package assets + dex'
$zip = [System.IO.Compression.ZipFile]::Open($unsigned, 'Update')
try {
  $dex = Join-Path $dexDir 'classes.dex'
  [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
    $zip, $dex, 'classes.dex', [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null

  $appFull = [System.IO.Path]::GetFullPath($appDir)
  Get-ChildItem $appFull -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($appFull.Length + 1).Replace('\', '/')
    $entry = 'assets/' + $rel
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip, $_.FullName, $entry, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
  }
} finally {
  $zip.Dispose()
}

& (Join-Path $bt 'zipalign.exe') -f 4 $unsigned $aligned
Assert-Ok 'zipalign'

Write-Host '[6/7] sign'
if (Test-Path $keystore) {
  Copy-Item $keystore $signKeystore -Force
} else {
  & keytool -genkeypair -v -keystore $signKeystore -storetype PKCS12 -alias $KeyAlias `
    -keyalg RSA -keysize 2048 -validity 10000 `
    -storepass $StorePass -keypass $StorePass `
    -dname 'CN=Zzx Job Plan, OU=Personal, O=Zzx, L=China, ST=China, C=CN'
  Assert-Ok 'keytool'
  $certDir = Split-Path $keystore -Parent
  if (-not (Test-Path $certDir)) { New-Item -ItemType Directory -Force $certDir | Out-Null }
  Copy-Item $signKeystore $keystore -Force
}

& (Join-Path $bt 'apksigner.bat') sign `
  --ks $signKeystore `
  --ks-pass "pass:$StorePass" `
  --key-pass "pass:$StorePass" `
  --ks-key-alias $KeyAlias `
  --v1-signing-enabled true `
  --v2-signing-enabled true `
  --v3-signing-enabled true `
  --out $signedTemp `
  $aligned
Assert-Ok 'apksigner sign'

Write-Host '[7/7] verify'
& (Join-Path $bt 'apksigner.bat') verify --print-certs $signedTemp
Assert-Ok 'apksigner verify'

if (Test-Path $OutApk) { Remove-Item -Force $OutApk }
Copy-Item $signedTemp $OutApk -Force

$size = [math]::Round((Get-Item $OutApk).Length / 1MB, 2)
Write-Host ''
Write-Host "APK: $OutApk"
Write-Host "Size: $size MB"
Write-Host "Keystore: $keystore"
