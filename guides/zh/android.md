# Android 14+ 原生端

Android [公开安装包](doc:downloads)仅支持 arm64-v8a。Kotlin 与 Jetpack Compose 通过 JNI 调用[共享内核](doc:native)。实际通话和后台使用见[手机指南](doc:mobile)。

## 构建和检查

在 Mac 或 Linux 安装 JDK 21、Bun、稳定 Rust、CMake 和 Android 命令行工具。设置 `JAVA_HOME` 和 `ANDROID_HOME`。审阅并接受适用的 SDK 许可后，从源码根目录执行。

```sh
rustup target add aarch64-linux-android --toolchain stable
sdkmanager 'platform-tools' 'platforms;android-37.2' 'build-tools;37.0.0' 'build-tools;36.0.0' 'ndk;29.0.14206865'
cargo fetch --locked
cd clients/android
./gradlew assembleDebug assembleDebugAndroidTest testDebugUnitTest lintDebug
bun --no-env-file check-apk.ts debug
```

构建流程核验 JNI 入口、16 KiB 页面对齐、ABI 和最低系统版本。调试与内部测试使用独立包名。正式构建还需生成第三方声明，使用自行保管的发行签名。详见[构建说明](https://github.com/isTrih/rble/tree/897fdcb1e1a9c65efd352f5a7903a001916e21ee/clients/android)。

## 音频与会话

登录前的连接检测只检查账号 HTTPS、语音 TLS 握手和一次 UDP 往返。试音在获得授权后录制 3 秒 Opus，结束或取消时清除内存中的音频。两项检查均不登录、不加入频道。试音在离开页面、切入后台或失去音频焦点时停止。

语音在用户主动加入时启动前台服务，按实际需要声明播放与麦克风类型。系统回收权限、音频焦点丢失或耳机断开时保护采集。通话结束释放音频焦点和唤醒锁。麦克风和音频帧不会经 Compose 转发。

短期会话保留在进程内。选择保持登录时，用 Android Keystore 和 AES-GCM 保护一次性续期凭据，绑定服务器名。退出登录后清除。

## 验收范围

用隔离的 ARM64 模拟器验证 Android 14 与 Android 17 的登录前检测、拒绝麦克风权限、试音中断、注册、UDP、切频道、引用回复和后台返回。真机另测蓝牙、来电、游戏负载、厂商省电策略和耳到耳延迟。后续安装包升级见[分发设计](doc:release)。
