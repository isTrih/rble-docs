# 旧版设置和数据位置

旧客户端的服务器数据库与界面偏好分别存放。表中的路径是上游历史默认值，便携包、沙箱和其他版本可能不同。

## 核对所在目录

| 系统 | 上游数据库 | 设置 |
|---|---|---|
| Windows | `%APPDATA%\Mumble\mumble.sqlite` | 当前用户注册表下的 Software\Mumble\Mumble |
| macOS | `~/Library/Application Support/Mumble/Mumble/.mumble.sqlite` | `~/Library/Preferences/net.sourceforge.mumble.Mumble.plist` |
| Linux | `~/.local/share/Mumble/Mumble/mumble.sqlite` | `~/.config/Mumble/Mumble.conf` |

## 迁移前备份

关闭客户端并确认数据库写入结束。用 SQLite 一致性备份保存数据，另行备份[个人证书](doc:cert)。旧库可能包含敏感信息，不应上传到公共仓库。Rble 的登录凭据由操作系统安全存储管理，请在新端重新登录。
