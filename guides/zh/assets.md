# 动静资产与九宫格气泡

每件使用图片的[装扮](doc:cosmetics)都必须有可独立绘制的静态基图。仅纯文字头衔允许省略 `asset` 或传 `null`。读取时根据 `text_only`、文字和 `color` 绘制，无需请求图片。服务端验证 AssetDescriptor 和样式字段，客户端按能力选取静态或动态版本。

## 三种头衔

| 显示方式 | 写入目录 | 客户端显示 |
| --- | --- | --- |
| 文字 | 省略 `asset`，填写 `style.text` | `text_only` 为真，按内容宽度布局 |
| 纯图片 | 提供 `asset`，省略 `style.text` | `image_only` 为真，等比限高，`label` 供读屏 |
| 图片加文字 | 同时提供 `asset` 和 `style.text` | 底板上叠加文字 |

文字颜色优先读取 `style.text_color`，其次读取 `style.color`。可单独设置 `style.background_color`。颜色为 `#RRGGBB` 或 `#RRGGBBAA`，末两位表示不透明度。公开引用返回 `color` 和 `background_color`。旧服务省略新字段时按原先的图文模式渲染。

## 描述符和格式

对象键不超过 512 字节，使用斜线分隔非空路径段。段内只允许 ASCII 字母、数字、点、短横线和下划线，禁止单独的点或双点。每边 1 至 8192 像素，总面积最多 16,777,216 像素。静态格式为 `webp`、`avif`、`png` 或 `jpeg`。

动态键与动态格式必须成对提供，且与静态键不同。支持声明 `rive`、`dotlottie`、`animated_webp`、`animated_avif`、`hevc_alpha` 和 `webm_alpha`。不使用 GIF。渲染参数可指定 1 至 120000 毫秒时长、循环、0 到 1 的透明度和归一化锚点、0.05 至 8 倍缩放和不超过 4096 的绝对偏移。

## 气泡示例

```json
{
  "kind": "chat_bubble",
  "name": "Tide",
  "asset": {
    "static_key": "bubbles/tide/base.webp",
    "static_format": "webp",
    "animated_key": "bubbles/tide/glow.riv",
    "animated_format": "rive",
    "width": 128,
    "height": 80,
    "render": { "looping": true, "opacity": 0.95 }
  },
  "style": {
    "insets": [16, 18, 16, 24],
    "padding": [12, 16, 12, 20],
    "text_color": "#193534",
    "link_color": "#005B61"
  }
}
```

两组边距均按上、右、下、左排列。上例的原图是 128 × 80，竖线位于 x = 24、110，横线位于 y = 16、64。四个角保留图案，上下边只横向拉伸，左右边只纵向拉伸，中间 86 × 48 的区域随消息宽高拉伸。短消息放不下两个角时，按同一比例缩小四角，保持原图切线位置。解码后的图像尺寸有变化时，先把切线换算到当前帧的像素坐标。

`insets` 使用原图像素，两个相对边距之和必须小于相应边长。`padding` 控制文字留白，服务端每边最多 1024，当前客户端按 0 至 32 个逻辑像素显示。原图透明度与 `render.opacity` 相乘，背景不额外铺色。`corner` 是单独的可选角标，使用独立描述符。

## 加载与缓存

登录后请求 `GET /api/v1/assets/{id}`。取成员名片里的 `asset_id` 和 `revision`，核对 `cosmetic.revision` 后再渲染当前样式。`resources` 只列出已经确认且与这件装扮绑定的主图、动图、附加层和角标。旧客户端仍能读取 `static_file`。个人头像没有目录样式。手填对象键不会自动增加读取权限。

原生端优先使用 WebP、JPEG 或 PNG 静态图。可播放的 Animated WebP 原图每边最多 1024 像素，2 至 36 帧，全部帧合计最多 2400 万像素。播放时最长边不超过 320 像素，帧间隔至少 100 毫秒。使用其他动态格式时请配一张兼容的基图。上传成品和按需下载的图像共用[本机媒体缓存](doc:chat)。

## 客户端降级

先显示 `static_key`。游戏模式、减少动态效果、解码失败或不支持格式时停用动画。隐藏窗口时停止提交并释放纹理。业务缓存按资产 ID 和修订号失效。用[直传方案](doc:media)准备每个变体，不能在音频线程拉取和解码。
