param(
  [string]$ResDir = (Join-Path $PSScriptRoot '..\android\res')
)

Add-Type -AssemblyName System.Drawing

function New-RoundedPath([single]$x, [single]$y, [single]$w, [single]$h, [single]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  if ($d -gt $w) { $d = $w }
  if ($d -gt $h) { $d = $h }
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc(($x + $w - $d), $y, $d, $d, 270, 90)
  $p.AddArc(($x + $w - $d), ($y + $h - $d), $d, $d, 0, 90)
  $p.AddArc($x, ($y + $h - $d), $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

function Draw-Glyph($g, [single]$s) {
  $cardW = 0.47 * $s
  $cardH = 0.41 * $s
  $cardX = 0.265 * $s
  $cardY = 0.345 * $s
  $cardR = 0.075 * $s

  # soft offset shadow under the card
  $shadow = New-RoundedPath ($cardX) ($cardY + 0.018 * $s) $cardW $cardH $cardR
  $shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(38, 22, 20, 70))
  $g.FillPath($shadowBrush, $shadow)
  $shadowBrush.Dispose()
  $shadow.Dispose()

  # two calendar rings
  $tabBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $tab1 = New-RoundedPath (0.348 * $s) (0.288 * $s) (0.045 * $s) (0.10 * $s) (0.022 * $s)
  $tab2 = New-RoundedPath (0.607 * $s) (0.288 * $s) (0.045 * $s) (0.10 * $s) (0.022 * $s)
  $g.FillPath($tabBrush, $tab1)
  $g.FillPath($tabBrush, $tab2)

  # white card
  $card = New-RoundedPath $cardX $cardY $cardW $cardH $cardR
  $cardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
  $g.FillPath($cardBrush, $card)

  # text lines
  $lineColor = [System.Drawing.Color]::FromArgb(150, 84, 87, 214)
  $pen = New-Object System.Drawing.Pen($lineColor, (0.021 * $s))
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $g.DrawLine($pen, (0.325 * $s), (0.515 * $s), (0.545 * $s), (0.515 * $s))
  $g.DrawLine($pen, (0.325 * $s), (0.585 * $s), (0.50 * $s), (0.585 * $s))
  $g.DrawLine($pen, (0.325 * $s), (0.655 * $s), (0.53 * $s), (0.655 * $s))
  $pen.Dispose()

  # green check badge
  $bcx = 0.695 * $s
  $bcy = 0.712 * $s
  $br = 0.102 * $s
  $badgeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 40, 171, 126))
  $g.FillEllipse($badgeBrush, ($bcx - $br), ($bcy - $br), ($br * 2), ($br * 2))
  $badgeBrush.Dispose()

  $checkPen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, (0.026 * $s))
  $checkPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $checkPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $checkPen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
  $g.DrawLines($checkPen, @(
    (New-Object System.Drawing.PointF((0.652 * $s), (0.712 * $s))),
    (New-Object System.Drawing.PointF((0.684 * $s), (0.744 * $s))),
    (New-Object System.Drawing.PointF((0.742 * $s), (0.676 * $s)))
  ))
  $checkPen.Dispose()

  $tabBrush.Dispose()
  $tab1.Dispose()
  $tab2.Dispose()
  $card.Dispose()
  $cardBrush.Dispose()
}

function Save-Icon([int]$size, [bool]$withBg, [string]$path) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)

  if ($withBg) {
    $rect = New-Object System.Drawing.RectangleF(0, 0, $size, $size)
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
      $rect,
      [System.Drawing.Color]::FromArgb(255, 72, 75, 208),
      [System.Drawing.Color]::FromArgb(255, 126, 111, 246),
      42.0
    )
    $bgPath = New-RoundedPath 0 0 $size $size (0.22 * $size)
    $g.FillPath($brush, $bgPath)

    $brush.Dispose()
    $bgPath.Dispose()
  }

  Draw-Glyph $g ([single]$size)
  $g.Dispose()

  $dir = Split-Path -Parent $path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force $dir | Out-Null }
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

$res = [System.IO.Path]::GetFullPath($ResDir)
$densities = [ordered]@{ 'mdpi' = 48; 'hdpi' = 72; 'xhdpi' = 96; 'xxhdpi' = 144; 'xxxhdpi' = 192 }

foreach ($d in $densities.Keys) {
  $path = Join-Path $res ("mipmap-$d\ic_launcher.png")
  Save-Icon $densities[$d] $true $path
  Write-Host "icon: $path"
}

$fg = Join-Path $res 'drawable-xxxhdpi\ic_launcher_foreground.png'
Save-Icon 432 $false $fg
Write-Host "foreground: $fg"
