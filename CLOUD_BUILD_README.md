# 没有 Mac 时：用 GitHub 的云端 macOS 生成 .ipa（无需本地 macOS）

> 这是为 `D:\DEEPSEEK\molo-car-control` 准备的云构建工程文件。当前状态：工程与 workflow 已生成，但尚未在 GitHub 实际运行，也未生成最终 `.ipa`；运行需要您的 GitHub 账号授权。

## 原理

`GitHub Actions` 可调用 GitHub 提供的云端 `macos-latest` 机器（免费额度因公开/私有仓库而异）。流程：

1. 上传本工程到 GitHub 仓库；
2. 在网页点 `Actions` → `Build unsigned iOS IPA` → `Run workflow`；
3. 云端 macOS 自动执行 `npm install` → `npx cap add ios` → `npx cap sync ios` → `xcodebuild CODE_SIGNING_ALLOWED=NO` → 打包 `Payload/`；
4. 构建完成后，在运行记录页面底部 `Artifacts` 下载 `MOLO-Car-Control-unsigned-ipa`，解压得到 `MOLO-Car-Control-unsigned.ipa`；
5. 把这个未签名 `.ipa` 传到手机，用您现有的签名工具/证书重签后安装。

## 需要的文件

- `package.json`：Capacitor 依赖；
- `capacitor.config.json`：App 名称 MOLO车控、Bundle ID `com.moloclone.carcontrol`、webDir `www`；
- `www/`：网页应用副本（Capacitor 打包内容）；
- `.github/workflows/build-ios.yml`：云端 macOS 自动构建 unsigned IPA 的完整脚本。

## 上传到 GitHub 的最简单方式

1. 注册/登录 GitHub，右上角 `+` → `New repository`，名称如 `molo-car-control`，选 `Public` 或 `Private` 都可（public 的 macOS runner 免费额度通常更宽松）。
2. 新仓库页面点 `uploading an existing file`。把 `D:\DEEPSEEK\molo-car-control` 里的这些内容拖进去并提交：
   - `www` 文件夹、`package.json`、`capacitor.config.json`；
   - 如果网页上传不能保留隐藏文件夹 `.github`，请在新仓库点 `Add file` → `Create new file`，文件名输入 `.github/workflows/build-ios.yml`，把本工程该文件的全部内容复制进去提交。
3. 提交后进入仓库 `Actions`，左侧选 `Build unsigned iOS IPA`，右侧 `Run workflow`。
4. 首次构建可能因 Capacitor/Xcode 版本变化失败；把 Actions 的错误日志发给我，我可以继续修正 workflow。

## 重要限制

- 该 workflow 生成的是**未签名 IPA**，不能直接安装；必须用您手机上的签名证书/工具重签。
- Bundle ID 默认 `com.moloclone.carcontrol`，签名配置需要与您的证书匹配；如签名工具要求 bundle id 或设备 UDID 描述文件，请按签名工具提示处理。
- 应用还是本地演示车控原型，不连接真实车辆。
- 免费/云端 runner 版本会变化，xcodebuild 输出及 Capacitor 版本可能需要按日志微调。
