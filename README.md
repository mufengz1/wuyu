# 重返雾雨岛 · 线上新版源码

《重返雾雨岛》/「雾里搜索」线上新版的整站静态源码镜像（V43）。在线试玩：<https://mufengz1.github.io/wuyu/>

## 目录

- `index.html` — 雾里搜索入口（主线进度 0/15，进度保存在浏览器 localStorage）
- `journal/index.html` — 雾雨岛 · 五日近况（主线第 1–15 章、后日谈与片尾）
- 其余 JS / CSS / 图片 / 音频为页面引用的资源
- `抓取说明.txt` — 抓取来源与原始说明

## 本地预览

在本目录运行：

```bash
python -m http.server 8124
```

然后打开 <http://127.0.0.1:8124/>（从「雾里搜索」入口开始），或直接打开 <http://127.0.0.1:8124/journal/>。

> 需要拖动片尾进度条时，本地请用支持 HTTP Range 的静态服务器（GitHub Pages / nginx 等）；`python -m http.server` 不支持 Range，拖动后音频会从头播放。

## 为静态托管做的调整

- 原站资源全部使用根路径（`/series31.css` 等），在 GitHub Pages 项目子路径 `/wuyu/` 下会 404，已统一改为相对路径。
- 移除了原站 Cloudflare 自动注入的 `/cdn-cgi/challenge-platform/...` 脚本。
- 以下两个接口为原站后端功能，纯静态托管下不可用：
  - `POST /api/portrait` — 相册「来稿箱」（`album.js`），失败时会给出「来稿箱暂时无法连接」提示，不影响主线。
  - `/visit/route` — 访客路线记录（`island.js`）。
  - 另：`journal/manor36.js` 在试填模式下的「从报馆开始试读」指向 `journal/proof.html`，原始站点资源中即未包含该页。

## 说明

虚构故事，含惊吓与丧亲情节。跳脸可在首页关闭，共三处，关闭后仍可正常通关。
