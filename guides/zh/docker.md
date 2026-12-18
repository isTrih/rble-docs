# Docker Compose 部署

在 Linux 上安装 Docker Engine 和 Compose v2。以下命令从固定的 Rble 提交构建镜像，首次运行需要下载 Ubuntu 软件包和源码。网络受限时可选[离线镜像](doc:offline)。

## 启动

```sh
git clone https://github.com/isTrih/rble-docker.git
cd rble-docker
docker compose config -q
docker compose up -d --build --wait
docker compose ps
```

等待 `server` 显示 `healthy`。容器以 UID 10001 运行，根文件系统只读。可写的 `/data` 挂在名为 `state` 的卷中。首次启动在卷中生成随机访客密码，后续重建会沿用原配置。

## 获取连接信息

默认宿主机地址是 `127.0.0.1:64738`。在无人旁观、未录屏的终端查看一次访客密码，不要将配置粘贴到工单或日志中。

```sh
docker compose exec -T server sed -n 's/^serverpassword=//p' /data/rble.ini
```

管理员密码需要[单独设置](doc:identity)。容器内的 `0.0.0.0` 允许同一容器网络访问，应隔离不受信任的工作负载。

## 更改宿主机端口

在项目根目录的 `.env` 里增加以下两行。示例仍只允许本机访问，容器内部端口保持 64738。

```ini
RBLE_BIND_IP=127.0.0.1
RBLE_PORT=26473
```

```sh
docker compose up -d --wait
docker compose port server 64738
docker compose port --protocol udp server 64738
```

调整映射会重建容器。对外开放前先完成[网络和证书配置](doc:network)。如果只改欢迎语或访客密码，可[在线更新](doc:reload)。

## 日常操作

```sh
docker compose logs --tail 50 server
docker compose exec -T server cat /usr/local/share/doc/rble/REVISION
docker compose exec -T server rble-health
```

健康检查会发送一次本地 UDP 查询，需要 `allowping=true`。停服可用 `docker compose stop server`。不要对生产项目使用 `down -v`，它会删除持久卷。
