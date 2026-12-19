# 托管账号与语音

以下步骤适用于全新的 Linux 主机，使用 Docker Engine、BuildKit、Compose v2.24 以上和 OpenSSL。原生客户端需要两个服务都能通过 TLS 验证。

## 构建匹配的镜像

把开发分支放在同一个父目录。正式发布时检出经过验证的一对子仓库完整提交，保留提交号和平台镜像摘要。

```sh
git clone --branch feat/community-directory --recurse-submodules https://github.com/isTrih/rble.git
git clone --branch feat/managed-community-storage https://github.com/isTrih/rble-docker.git
cd rble-docker
export RBLE_REV=$(sed -n 's/^  RBLE_REV: //p' .github/workflows/managed.yml)
test "$(git -C ../rble rev-parse HEAD)" = "$RBLE_REV" || exit 1
export COMPOSE_PROJECT_NAME=rble-managed
export COMPOSE_FILE=compose.managed.yaml:compose.storage.yaml
export RBLE_DATA_ROOT=/srv/rble-data
docker compose config -q
docker compose build
```

示例构建本机架构，生成 `rble-accounts:dev` 和 `rble-managed:dev`。跨架构或受限网络可参考[离线安装](doc:offline)。后面的命令沿用同一个 shell 和目录。

需要头像与附件存储时，再配置[可选 S3 直传](doc:media)。默认关闭。

## 准备持久化目录

先读[证书要求](doc:network)。下方两个文件路径替换成你的证书链和对应的无口令 PEM 私钥路径。限制源文件访问。脚本只接受尚不存在的目标目录，父目录应由管理员控制。

```sh
sudo bash scripts/prepare-managed.sh "$RBLE_DATA_ROOT" /etc/rble/tls/fullchain.pem /etc/rble/tls/privkey.pem
docker compose run --rm -T --no-deps accounts init
```

脚本创建 `accounts`、`voice`、`private` 和 `czdb` 四个子目录。服务使用 UID 10001，账号库和语音库各有独立写入者。`init` 只执行一次，生成 `private/first-admin.invite`。通过私密渠道将它导入密码管理器，按[账号初始化](doc:identity)完成注册。不要打印文件内容。

## 启动和检查

```sh
docker compose up -d --no-build --pull never --wait
docker compose ps
docker compose exec -T accounts rble-accounts check
docker compose exec -T server rble-health
```

两个服务都应显示 `healthy`。在本地完成[验收](doc:verify)。如需管理页面，请配置精确的[管理台来源](doc:console)。IP 库需单独选择[离线或自动更新](doc:region)。保存项目名、文件顺序和目录路径，后续启动使用同一组设置。

## 维护已有实例

重建容器前[备份两套数据库](doc:backup)。遇到库缺失或迁移校验失败请立即停止并恢复匹配版本。不要重新执行 `init`，也不要把独立模式的 Compose 文件覆盖上去。
