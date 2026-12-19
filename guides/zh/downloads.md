# 下载与安装

镜像与 GitHub 原始下载提供同一份 ZIP。镜像不可用时，请选择对应的 GitHub 原始下载。首次加入还需要社区的服务器地址和账号或邀请码。

## 安装 Windows 版

使用 Windows 10 22H2 或更高版本的 x64 电脑。打开「设置 → 系统 → 系统信息」，查看系统类型。此包只面向 x64 处理器。

1. 下载 ZIP，按下方方法核对 SHA-256。
2. 右键选择「全部解压」，打开解压后的 `Rble` 文件夹，运行 `Rble.exe`。
3. 看到登录窗口后，先[检测连接和试音](doc:connect)。

此预览包未做 Windows 代码签名，系统可能提示发布者未知。已核对 x64 文件格式、依赖和文件清单，同版源码通过 Windows 编译与单元测试。实际游戏负载和音频设备仍需真机验证。如系统拦截，请保留安全防护，停止安装并向管理员确认。

## 安装 Mac 版

点苹果菜单的「关于本机」，确认系统为 macOS 26 或更高版本，「芯片」一栏显示 Apple 系列芯片。此包不支持 Intel Mac。

1. 核对下载的 ZIP 后，双击解压。
2. 把 `Rble.app` 拖到「应用程序」，从那里打开。
3. 首次试音或开麦时，按系统提示允许访问麦克风。

Mac 版使用 Developer ID 签名并通过 Apple 公证。已验证解压后的公证票据、Gatekeeper 检查和应用启动。

## 核对下载文件

展开上方对应系统的「查看 SHA-256 校验值」。在 ZIP 所在文件夹打开 PowerShell 或终端，运行对应命令。将输出的 64 位校验值逐位比对，字母大小写可以忽略。若文件名有变化，请替换命令中的文件名。

**Windows PowerShell**

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\Rble-0.1.0-windows-x64.zip | Select-Object -ExpandProperty Hash
```

**macOS 终端**

```sh
shasum -a 256 Rble-0.1.0-macos-arm64.zip
```

如果校验值不同，请勿打开文件。删除该下载副本，改用 GitHub 原始下载并再次核对。校验值可用来检查文件是否一致，不能代替操作系统的签名验证。

## 更新与其他设备

更新前在托盘或菜单栏选择「退出 Rble」。将新版本解压到单独的文件夹，保留旧版，确认新版本能登录和通话后再处理旧文件。需要帮助时查看[常见问题](doc:help)。

iPhone 版目前仅限受邀的 TestFlight 内测，暂无公开邀请。首版没有 Android 安装包或网页版客户端。
