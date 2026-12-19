Rble 使用客户端自有图标 `clients/assets/rble.svg`。桌面截图 `desktop.png` 由 `clients/slint/src/preview.rs` 的预览功能在 macOS 上生成，画面由 Slint 实际渲染，所有频道、人物、消息和装扮均来自合成示例。无需读取任何真实服务器数据。

`login.png` 和 `sound-check.png` 分别来自同一预览工具的 `windows-login.png` 与 `windows-check.png`，使用空白表单，无真实检测结果。Both sign-in and sound-check images use the synthetic Slint preview at [e2e9858](https://github.com/isTrih/rble/blob/e2e9858f82615b2af155081b8d854f43a24bda5b/clients/slint/src/preview.rs). No live accounts or recordings were used.

The logo comes from Rble's client assets. The Slint preview renderer generated the desktop image on macOS with synthetic data only. The screenshot includes icons by [Lucide](https://lucide.dev/) and emoji by [OpenMoji](https://openmoji.org/), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Keep the source and attribution with redistributed images.
