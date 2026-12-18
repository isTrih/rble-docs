# 翻译和术语

文档在 `guides/zh` 和 `guides/en` 下按相同文件名配对。保留的上游 Qt 翻译文件只适用于原有桌面端，Rble 各端独立维护界面文本。

## 修改同一篇指南

同步修改两种语言。文件以一个一级标题和单段简介开头，随后使用对应顺序的二级标题。同一位置使用相同的 `doc:` 目标。命令、协议字段、位号和单位不随语言变化。新页面先在 `site/catalog.mjs` 登记。

```sh
bun install --frozen-lockfile --ignore-scripts
bun run test
bun run preview
```

## 审校要点

用“频道”表示 Channel，“分类”表示不可进入的 Section，“公共置顶”对应 Pin。检查手机长标题、代码复制、同节语言切换和搜索。改写上游资料时保留[许可](doc:license)和原稿链接。
