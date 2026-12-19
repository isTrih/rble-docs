# 频道点歌机与交互卡片

共享协议 `crates/rble-protocol/src/chat.rs` 已包含点歌机和交互卡片的 Rust 类型。首版只定义接口，没有播放进程、媒体接收器、回调路由或远程执行入口。

## 控制与状态

`JukeboxV1` 提供 `command` 和 `now_playing`。授权宿主以当前频道实例和实际操作者发起操作，不能信任消息自报的用户。`JukeboxCommandV1` 支持 `enqueue`、`remove`、`vote_skip`、`pause`、`resume`。点歌只接受受控曲库的 track_id。示例为协议值。

```json
{ "op": "enqueue", "track_id": "demo-track-01" }
```

`NowPlayingV1` 携带频道实例、修订号、队列项 ID、标题、请求者、毫秒进度和暂停状态。切房后立即丢弃上一实例状态。将来播放流量须独立限额，语音优先。

## 交互卡片

`InteractiveCardV1` 组合应用 ID、展示卡片和操作列表。操作仅传 `action_id` 和显示名称。后续由宿主重新验证用户、频道、应用和动作权限，再派发给[授权应用](doc:wasm)。现有[消息](doc:messages)可阅读历史卡片，成员不能发送或编辑卡片。
