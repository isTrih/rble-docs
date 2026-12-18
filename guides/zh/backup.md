# 备份与恢复

托管实例的恢复点需要同时覆盖账号库、语音库、配置、证书、运行镜像和可选 IP 库。单独恢复一个 SQLite 文件可能使用户或频道实例对不上。

## 维护窗口内备份

以下示例使用[外部持久化目录](doc:managed)。先确认无人在线，阻止新写入，在本机准备只允许管理员读取的备份路径，放在数据目录之外。记录两张不可变镜像的 ID、Compose 文件顺序和当前代码版本。

```sh
docker compose stop server accounts
sudo sqlite3 -readonly "$RBLE_DATA_ROOT/accounts/registry.sqlite" 'PRAGMA quick_check'
sudo sqlite3 -readonly "$RBLE_DATA_ROOT/voice/rble.sqlite" 'PRAGMA quick_check'
```

两次都应返回 `ok`。使用受保护的加密备份工具完整保存目录，包括 SQLite 的 WAL、SHM 和 `current` 指向的实际版本。密钥单独托管。备份失败时不要更新镜像，按原版本恢复服务。

## 隔离试恢复

恢复到新的绝对路径，核对 UID 10001、0700 目录、证书权限和数据库校验。创建另一个 Compose 项目，禁用外部网络和端口并使用原镜像。先启动账号服务，再启动语音，复核[健康检查](doc:verify)。禁止在恢复库上执行 `init`。

升级失败时停止新写入，恢复完整旧数据与镜像组合。回退可能丢失快照后的写入，并恢复旧会话。开放前重新核对撤销和禁用记录。

## 独立语音容器

`rble-docker/scripts/backup.sh` 只面向独立 Compose 的 `state` 卷。它会停服并归档，原先在线时会重新启动。归档含敏感配置，需加密保存。不能用这个脚本替代托管双库备份。
