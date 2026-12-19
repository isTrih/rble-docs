# Rble 官方文档 · Rble documentation

[简体中文](https://istrih.github.io/rble-docs/) · [English](https://istrih.github.io/rble-docs/en/) · [Core](https://github.com/isTrih/rble) · [Docker](https://github.com/isTrih/rble-docker)

[下载客户端](https://istrih.github.io/rble-docs/downloads/) · [第一次通话](https://istrih.github.io/rble-docs/documentation/join/) · [使用指南](https://istrih.github.io/rble-docs/documentation/) · [常见问题](https://istrih.github.io/rble-docs/documentation/using/help/)

Rble 是独立的开源语音与团队通信项目。双语站由 Bun 构建为静态文件。站内导航与全文搜索使用本地索引，按 Ctrl / ⌘ K 打开搜索。指南标识当前可用能力、上游参考与后续计划。

The site generates matching Chinese and English routes. Switching language preserves the current section. Search runs locally. Pages marked as upstream references or plans describe capabilities outside the current release.

## 本机预览 · Preview

Use Bun 1.2.20 or newer. Run these commands at the root of this repository.

```sh
bun install --frozen-lockfile
bun run test
bun run preview
```

打开 [中文首页](http://127.0.0.1:4173/rble-docs/) 或 [English home](http://127.0.0.1:4173/rble-docs/en/)。修改文章后重新执行 `bun run test`。预览服务仅绑定回环地址，端口可通过 `PORT` 指定。

Run `bun run browser` after a build. It starts its own loopback server. Set `CHROME_PATH` to an installed Chromium or Google Chrome executable. The default on macOS is the standard Chrome application. Browser checks cover language switching, search and keyboard navigation, responsive layouts, both themes and accessibility samples. Screenshots stay under `.test/`.

## 内容与检查 · Editing

1. 在 [site/catalog.mjs](site/catalog.mjs) 登记唯一标识、分组、路由和可选的上游来源。在 [guides/zh](guides/zh) 与 [guides/en](guides/en) 新增文件，保持两种语言的小节顺序与示例一致。
2. Use `doc:` links for other guides. Keep local resources in [site/assets](site/assets) and document the source and license. Never include production data, credentials, uploaded media or live server screenshots.
3. `bun run test` 重新生成 `dist/`，核对路由、锚点、目录、搜索索引、来源、署名及敏感内容。若相邻目录有匹配的 `../rble` 源码，还会对照 OpenAPI 和 Rust 校验示例、权限位、格式与接口。可设置 `RBLE_CORE` 显式指定源码路径。
4. Update the full core commit in [pages.yml](.github/workflows/pages.yml) when a public contract changes. CI uses that revision for repeatable checks. The browser test also blocks unexpected external resource requests.

## 发布 · Publishing

客户端发布后更新[签名清单](site/assets)、两种语言的验证示例和签名状态。[下载入口](site/downloads.mjs)默认使用 Rble 直连。Windows 和 Mac 另有备用镜像与 GitHub 原始下载。运行 `bun run verify:downloads` 核对在线清单，再逐一下载三个平台的安装包和增量补丁，校验长度及 SHA-256。镜像只用于公开桌面安装包。

Run `bun run verify:downloads` after publishing. It compares the live update feeds with the signed local copies, then checks the installers and patches in Rble storage and both desktop downloads on GitHub and the mirror. This network check is separate from offline site validation.

[GitHub Actions](.github/workflows/pages.yml) checks feature branches and pull requests. Successful pushes to `main` publish only `dist/` through the protected `github-pages` environment. Manual runs default to checks only. Select `main` and enable `publish` to redeploy. Keep `main` in the deployment branch policy of `github-pages`. The historical `master` branch stays unchanged. Neither the core checkout nor test outputs are included in the site artifact.

## 来源与许可 · Sources and licenses

- 上游 [Mumble 官网](https://www.mumble.info/) 的 Hugo 源码保留在 [hugo/](hugo/) 内。Rble 独立构建与发布。具体页面的原文、改编和例外许可见[来源](guides/zh/source.md)和[许可](guides/zh/license.md)。
- The [upstream snapshot](https://github.com/isTrih/rble-docs/tree/f15a702967ba20fd6755739acee340de25c44553/hugo) and its copyright notices remain available. The [BSD 3-Clause license](LICENSE) applies except where a page specifies a separate license. Designated Ice guides retain CC BY-SA 2.5. See [sources](guides/en/source.md), [licenses](guides/en/license.md) and [asset credits](site/assets/README.md).
