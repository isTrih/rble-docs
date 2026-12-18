# Ubuntu 与 systemd

这条路径适合直接管理 Linux 进程的主机。标准构建在 Ubuntu 24.04 LTS 的 x86-64 环境验证，使用 Qt 5、OpenSSL、Protobuf 和 SQLite。

## 编译和测试

```sh
sudo apt-get update
sudo apt-get install -y git ca-certificates
git clone --recurse-submodules https://github.com/isTrih/rble.git
cd rble
sudo apt-get install -y --no-install-recommends $(cat ops/build-packages.txt)
bash ops/build.sh
build/rble-server --version
```

构建脚本默认并行两个任务并执行 CTest。内存紧张时用 `JOBS=1 bash ops/build.sh`，或者在构建机上生成[离线镜像](doc:offline)。普通源码 ZIP 缺少四个固定版本的子模块。

## 安装服务

```sh
sudo bash ops/install.sh
sudoedit /etc/rble/rble.ini
sudo systemctl enable --now rble
sudo systemctl status rble --no-pager
sudo journalctl -u rble -n 40 --no-pager
```

安装脚本创建独立系统用户、配置目录、状态目录和服务单元，不覆盖已有 INI 文件。示例只绑定回环地址，默认没有访客密码。请在远程开放前填写 `serverpassword`。服务账号必须能读配置和证书，并能写入 `/var/lib/rble`。

## 核对安装结果

```sh
systemctl show rble -p User -p MainPID -p NRestarts
sudo ss -lntup 'sport = :64738'
sudo -u rble test -s /var/lib/rble/rble.sqlite
```

应该同时存在 TCP 和 UDP 监听。`-fg` 使进程由 systemd 监管。首次创建的数据库默认关闭 SuperUser 密码登录，按[账号管理](doc:identity)设置。

## 升级

先备份并确认没有在线用户，在新的检出目录编译并测试。再次运行 `sudo bash ops/install.sh` 安装二进制，检查配置差异后在维护窗口执行 `sudo systemctl restart rble`。只改支持的配置项时使用[热更新](doc:reload)。
