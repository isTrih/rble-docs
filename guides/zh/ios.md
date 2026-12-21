# iPhone 客户端

iOS 使用 SwiftUI 与 AVAudioSession，通过 C ABI 连接[共享内核](doc:native)。应用标识为 `com.chaozj.rble`。工程与保留的 macOS 参考工程分开。

[锁屏与灵动岛](doc:mobile)由独立的 WidgetKit 扩展显示。主应用负责通话和音频生命周期。实时活动扩展需要单独的签名标识。

## 构建模拟器版本

使用 Xcode 27 和 iOS 27 SDK 构建，主程序、Rust 音频库和实时活动扩展以 iOS 18.0 为最低版本。手表仍要求 watchOS 26。在 Apple Silicon Mac 上安装 CMake、Bun 和稳定 Rust 工具链。若装有多套 Xcode，可在当前终端设置 `DEVELOPER_DIR` 选择 27 版。在 `rble` 根目录执行以下命令，构建阶段会为所选平台编译 Rust 静态库。

```sh
rustup target add aarch64-apple-ios aarch64-apple-ios-sim aarch64-apple-watchos aarch64-apple-watchos-sim --toolchain stable
xcodebuild -project clients/ios/Rble.xcodeproj -scheme Rble \
  -configuration Debug -sdk iphonesimulator \
  -destination 'generic/platform=iOS Simulator' CODE_SIGNING_ALLOWED=NO build
```

模拟器可验证登录、频道状态、富文本、引用和退出。不要用模拟器推断蓝牙采集延迟或后台音频稳定性。

iOS 18 通过 AVFoundation 的队列回调逐帧压缩视频，iOS 26 起使用异步读写接口。两条路径共用尺寸、帧率、码率上限及音频和封面处理逻辑。测试时发送一段有声视频，确认画面方向、音轨、封面和时长。

## 检查真机音频

登录前打开[本地试音](doc:connect)。分别在录音和回放时测试停止、关闭页面、切到后台、拔耳机和接听来电。确认试音不会在恢复时自行重启。拒绝授权应能继续检测网络。登录后用独立设备和另一成员验证真实双向语音。

从构建 18 起，通话使用一个 RemoteIO 单元管理录音和播放。闭麦外放优先使用 `playback`。双向会话使用 `playAndRecord` 和 `default` 模式，Rust 负责降噪和回声消除。内置设备首选 48 kHz 和 5 ms，实际时钟以系统协商结果为准。

蓝牙通话只选择 HFP 输入，验证对应的 HFP 输出、声道和采样率稳定后再打开音频单元。模拟器可检查合成的端口变化和设备不可用时的处理。外放音量、双向通话与实际延迟仍要用真机验证。对听筒、外放、有线和蓝牙分别测试首字、双讲、拔耳机、切后台、来电中断和恢复。路由或采样率变化后确认设备重开，断开耳机时检查麦克风安全状态。对照[延迟指南](doc:latency)分别记录每条路由。

在安静的私密环境中，使用两个不同的测试账号。让另一端确认中断期间没有收到你的声音。分别在已连接和切换 Wi-Fi 与移动网络的重连期间做以下检查。

| 操作 | 预期表现 |
| --- | --- |
| 拔下有线耳机或断开蓝牙耳机 | 收发都关闭，手机不会自动转为外放或使用内置麦克风。重新接入耳机后手动开启 |
| 接听电话再挂断 | 即使系统允许恢复，麦克风仍保持关闭。只有中断前开启的收听可以自动恢复 |
| 通话中拔下耳机，再结束来电 | 系统的恢复通知不会重新打开收听或麦克风 |
| 系统没有通知恢复 | 点扬声器尝试恢复收听。若系统音频仍被占用，等系统通话结束后再试 |

## 分发测试版本

在 Apple 团队下核对 App 记录、标识、签名能力和构建号。Release 构建需要 cargo-about 及锁定的依赖。用 Xcode Archive 归档，验证隐私说明与第三方声明，上传 App Store Connect。

当前版本固定为 `0.2.0`，发版时同步递增手机、实时活动和手表的构建号。关闭自动改号和「仅限内部测试」。内部测试与外部测试分别核对。外测需要选择允许外部分发的构建，分配给对应群组并完成 Apple 要求的 Beta 版 App 审核。审核用登录信息仅填入 Apple 的专用字段。测试说明应清楚区分安装邀请与社区账号。

Apple 允许在等待审核时创建公开链接。群组有获批并开始分发的构建后，再从未登录 App Store Connect 的设备打开邀请页，确认显示 Rble 且可以加入。具体步骤见 [Apple 外测指南](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers/)。

## watchOS 26 与独立登录

`RbleWatch` 目标随 `Rble` 构建。应用标识为 `com.chaozj.rble.watchkitapp`。手表使用自己的钥匙串、URLSession 和 Network.framework，语音编解码、抖动缓冲和协议由 `rble-core` 的 `voice-codec` 功能提供。手表用 `platform=watchos` 创建独立设备会话，向 `POST /api/v1/voice/tickets` 提交频道实例 `instance`。收到 `voice_in_use` 时先征求用户确认，再以 `takeover=true` 重试。

从构建 22 起，手表使用 LiveCommunicationKit 管理外呼，并在手表应用中声明 `audio` 和 `voip`。等系统接受外呼并激活音频后，才建立音频图和语音连接。若系统拒绝或超时，保留消息浏览和发送功能，通话失败时根据错误提示排查。模拟器不能验证设备所在地区能否使用系统通话服务。

归档还需要 `arm64_32` 真机切片。运行 `rustup toolchain install nightly-2026-10-15 --profile minimal --component rust-src`，只为该架构从源码构建标准库。其余目标继续使用稳定工具链。请在配对真机上验证蜂窝接听、蓝牙双向、来电中断与熄屏恢复。
