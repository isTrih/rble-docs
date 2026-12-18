# 离线安装与镜像

语音主机只需导入已验证的运行镜像。建议在单独的构建机完成编译和测试，提前确认目标是 Linux amd64 还是 Linux arm64。

## 导出一对镜像

完成[托管构建](doc:managed)后，在相同 shell 中运行以下命令。`dev` 是本地标签。不同 CPU 架构要分别构建并实际运行测试。

```sh
docker image inspect --format '{{.Os}}/{{.Architecture}} {{.Id}}' rble-managed:dev rble-accounts:dev
docker image save -o rble-pair.tar rble-managed:dev rble-accounts:dev
sha256sum rble-pair.tar > SHA256SUMS
```

通过可信渠道记录校验值、源码提交和两个镜像 ID。归档只包括镜像，证书、数据库、环境文件、邀请和备份必须另行保护。

## 在目标主机校验

```sh
sha256sum -c SHA256SUMS
docker image load -i rble-pair.tar
docker image inspect --format '{{.Id}} {{.Architecture}}' rble-managed:dev rble-accounts:dev
```

比对可信记录，给两张镜像分别加唯一版本标签。用 `RBLE_MANAGED_IMAGE`、`RBLE_ACCOUNT_IMAGE` 选择相应标签。新实例仍要准备目录和证书，已有实例先执行[备份](doc:backup)。

## 镜像加速

使用镜像站时把转发前缀放在拉取的镜像引用中，保留命名空间、仓库和版本。只转发公开镜像。以发布方签发的目标平台清单摘要校验，再核对镜像 ID。禁止将带路径的镜像前缀写入 Docker 的 `insecure-registries`。若摘要不一致，停止切换。
