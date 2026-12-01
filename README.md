# 求职计划 · 手机 App

把 `计算机求职半年计划.md` 做成了一个离线可用的手机 App：26 周计划、每日打勾、进度统计、里程碑和资源清单都在里面。

## 产物

| 文件 / 目录 | 说明 |
| --- | --- |
| `求职计划-v1.1.0.apk` | **最新安装包**（约 62 KB），可直接安装 / 转发；`安装包` 文件夹里也有一份 |
| `app/` | App 源码（HTML / CSS / JS，纯离线，无需构建也可用浏览器打开） |
| `android/` | 原生 WebView 壳工程（包名 `com.zzx.jobplan`） |
| `build/build-apk.ps1` | 一键重新打包脚本 |
| `build/validate.js` | 计划数据检查脚本（26 周 / 182 天 / 日期连续性） |
| `build/sdk/` | 打包用的 Android 工具链（仅重打包时需要） |
| `签名证书/` | APK 签名证书，**以后更新必须保留** |
| `计算机求职半年计划.md` | 原始计划文档 |

## 安装到手机

最新安装包在：

```text
D:\zzx的代码\手机\安装包\求职计划-v1.1.0.apk
```

项目根目录也放了一份 `求职计划-v1.1.0.apk`。把它传到手机（微信 / QQ / 数据线），然后：

1. 在手机文件管理器或聊天软件里点开这个 APK
2. 按提示允许“安装未知应用”
3. 覆盖安装即可，桌面图标不变，之前的打勾进度会保留（签名证书相同）

> v1.0.0 当时是通过 USB 放进荣耀 X50 下载目录安装的。安装包没有联网权限，放心装。

如果手机上提示“应用未安装”：

- 确认手机存储空间足够
- 在系统设置里允许文件管理器 / 浏览器“安装未知应用”
- 或者把电脑上的 `求职计划-v1.1.0.apk` 用微信 / QQ 传给自己再安装

## App 里有什么

- **今日**：按手机日期自动定位到第几周、哪一天，显示当天“学什么 / 做什么”，点右侧圆圈即可打勾；已完成的当天会变成绿色
- **左右滑动**：在“今日”页左右滑动可查看前后日期的任务，跨天或回到前台时会自动切到当天；点“回到今天”可复位
- **计划**：5 个阶段、26 周、182 天的完整表格；可以按阶段筛选，点进任意一周查看每天的任务、本周算法和复盘提示
- **更多**：7 个里程碑、资源清单、学期 / 寒假作息、使用说明和“每天只问自己一句”
- **进度与日期**：顶部显示总进度、已完成天数、距 2027/5/30 倒计时
- **本地保存**：打勾记录保存在手机本地，退出、重启都不会丢；卸载 App 会清空
- **完全离线**：没有申请网络权限，不会上传任何数据

## 版本与签名

| 项目 | 值 |
| --- | --- |
| 版本 | 1.1.0（versionCode 2） |
| 包名 | `com.zzx.jobplan` |
| 最低系统 | Android 7.0（minSdk 24） |
| 目标系统 | targetSdk 34 |
| 签名证书 | `签名证书/job-plan.keystore` |
| 证书别名 | `jobplan` |
| 证书密码 | `jobplan2026`（store 和 key 相同） |
| 证书 SHA-256 | `63b6c3770c92761b296e72a7c0779c07fc3be70d490b7ae1d410204e65cde1a3` |
| 安装包 SHA-256 | `f68b5f3863da02bc381dbfd2aeeb0f33e2f257a76fb36755ae85b5db59471e82` |

**不要删除或丢失 keystore。** 以后发布更新必须用同一张证书签名，否则不能覆盖安装，只能先卸载旧版（进度会丢）。

## 修改计划内容

计划数据全部在 `app/data.js`：

- `weeks[]`：每周的日期、标题、每天“学什么 / 做什么”、本周算法
- `stages[]`：5 个阶段和筛选名称
- `milestones[]`：7 个里程碑
- `resources[]` / `rhythm` / `howto`：资源、作息、使用说明

改完后先检查数据：

```powershell
node .\build\validate.js .\app\data.js
```

然后重新打包：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\build\build-apk.ps1
```

打包脚本会输出并签名 `求职计划-v1.1.0.apk`。

### 发布新版本

1. 修改 `app/` 里的内容和 `app/data.js`
2. 同步修改版本号（两处都要改，`AndroidManifest.xml` 里的值会覆盖 aapt2 参数）：
   - `android/AndroidManifest.xml` 的 `android:versionCode`（每次 +1）和 `android:versionName`
   - `build/build-apk.ps1` 里的 `--version-code`、`--version-name` 和默认输出文件名
3. 重新运行上面的打包命令
4. 用同一个 `签名证书/job-plan.keystore` 签名，手机上可以覆盖安装，进度保留

## 网页版 / 调试

不装 App 也能看：直接用浏览器打开 `app/index.html`。

调试用的地址参数：

- `app/index.html?tab=plan`：直接打开“计划”
- `app/index.html?tab=more`：直接打开“更多”
- `app/index.html?week=W1`：直接打开第 1 周详情
- `app/index.html?date=2027-03-10`：把“今天”固定到某一天（仅调试用）

同一个 Wi-Fi 下想让手机浏览器打开，可以在 `计划` 目录运行：

```powershell
python -m http.server 8080
```

然后手机访问 `http://电脑的局域网IP:8080/app/index.html`。这只影响调试，不是安装包。

## 技术说明

- App 是一个 WebView 壳，页面和资源全部打进 APK 的 `assets/`，不联网
- 打勾数据通过 JavaScript 接口写入 Android `SharedPreferences`（`plan_store`）
- 没有第三方 SDK、没有广告、没有统计、没有网络权限
- 打包工具：Android platform 36 + build-tools 34 + JDK 22；`build/sdk` 只用于重打包，不需要时可以整体删除
