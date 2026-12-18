# 独立语音容器

独立 Compose 使用原生访客与注册用户机制，适合验证旧的语音环境。Rble 邀请注册、管理台和频道聊天需要[托管部署](doc:managed)。

## 启动独立实例

在未设置其他 Compose 项目变量的终端执行。默认仅向宿主机回环地址发布语音端口。

```sh
git clone https://github.com/isTrih/rble-docker.git
cd rble-docker
docker compose -f compose.yaml config -q
docker compose -f compose.yaml up -d --build --wait
docker compose -f compose.yaml ps
```

容器以 UID 10001 运行。首次启动在 `state` 卷的 `/data/rble.ini` 中生成随机访客口令，重建会沿用现有文件。管理员应通过受控的私有卷访问工具管理口令，避免把配置、命令历史和屏幕输出发到工单。

## 检查两种传输

```sh
docker compose -f compose.yaml port server 64738
docker compose -f compose.yaml port --protocol udp server 64738
docker compose -f compose.yaml exec -T server rble-health
docker compose -f compose.yaml exec -T server cat /usr/local/share/doc/rble/REVISION
```

健康检查依赖 `allowping=true`。`RBLE_BIND_IP` 和 `RBLE_PORT` 只改变宿主机映射，修改后会重建容器。开放外部访问前先核对[网络与证书](doc:network)。

## 停服和维护

`docker compose -f compose.yaml stop server` 会保留卷。带 `-v` 的清理操作可能删除数据库。按[备份说明](doc:backup)验证恢复。仅调整欢迎语时可尝试[在线重载](doc:reload)。
