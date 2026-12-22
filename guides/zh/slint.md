# Slint 桌面端

Windows x64 和 macOS 共用 `clients/slint`。Slint 1.18.1 负责界面，winit 接收窗口事件，FemtoVG 通过 wgpu 提交给 DX12 或 Metal。语音归共享的 [Rust 内核](doc:native)管理。

## 本地构建

在 `rble` 仓库安装稳定版 Rust 1.92 或更新版本、CMake、Bun 和本机 C++ 工具链。Windows 原生打包用 MSVC x64，Mac 使用 Xcode 27 和 macOS 27 SDK。主程序与视频编码工具的最低系统均为 macOS 26。Windows 中文安装包使用 Unicode NSIS 3。打包还要用 cargo-about 收集许可证。

```sh
cargo install cargo-about --version 0.9.3 --features cli --locked
cargo test --locked --manifest-path clients/slint/Cargo.toml
```

在相应平台选择一条命令。Mac 交叉构建 Windows 还需 Rust 的 `x86_64-pc-windows-gnu` 目标与 MinGW-w64。Windows 产物为单用户中文 `-setup.exe` 和 SHA-256。Mac 产物为包含独立 AVFoundation 转码程序的 `Rble.app`。这两种构建均输出到 `build/slint`。

```sh
bun clients/slint/package.ts macos
bun clients/slint/package.ts windows
```

Mac 分发时先签内嵌的 `RbleMedia`，再签整个应用并公证。使用 `bun clients/slint/macos-installer.ts <已公证的应用> <新目录>` 生成签名的 `.pkg`，公证并装订票据后再计算 SHA-256。桌面端按[签名清单](doc:release)获取安装包。

## 窗口和热键

登录窗口采用竖向布局。主窗、托盘和简易浮窗共享会话。按键说话默认选择 F8，快捷键冲突时换键，松开时立即停止发送。测试前检查系统麦克风权限。参见[快捷键](doc:shortcut)。

登录、聊天、管理中心和图片窗口共用标题栏。Windows 使用右上角圆角按钮，Mac 使用左上角红黄绿按钮。需要解释的按钮、问号和术语共用窗口内提示层。悬停时提示淡入，尖角指向控件。Windows 11 优先使用 DWM 系统圆角，系统不支持时按显示器缩放比例设置窗口区域。最大化时取消圆角。图片预览按需创建独立窗口，复用主会话的下载、转发和访问检查。切图时复用窗口，关窗后释放显示资源。

## 桌面媒体与更新

桌面偏好保存在 `client.sqlite`。媒体按服务器和账号隔离，使用各自的 `media.sqlite`。持久登录凭据由操作系统保管，清理媒体缓存保留登录状态。

文字会话由 Slint 渲染。支持的哔哩哔哩链接进入视口时才创建系统 WebView2 或 WKWebView 子视图。进入游戏模式、隐藏窗口、打开遮挡播放器的弹层或滚出视口时释放。Windows 交叉编译包由 NSIS 安装经过校验的 x64 WebView2 加载器。若设备缺少 WebView2 运行时，可用消息上方的原链接。

更新下载、补丁合成和摘要验证独立于语音。见[更新签名与安装时机](doc:release)。使用预览构建做本地演练时，分别检查有草稿、失去频道权限、更新期间切换通话和原账号重开。

## 游戏场景验收

双屏上让外屏显示频道，在主屏启动全屏游戏。分别检查自动检测和手动游戏模式，确认说话指示只随状态跳变。最小化和恢复主窗，记录 GPU 提交和显存变化，再运行[语音延迟测试](doc:latency)。截图预览不能证明游戏帧时间或实际驱动开销。
