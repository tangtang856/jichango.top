# jichango.top — 纯原生 HTML + CSS 轻量静态站

本项目已完全去除构建器与外部框架依赖，采用**纯静态 HTML + 原生 CSS + 极简原生 JS**实现，所有资源与站内跳转均严格使用标准相对路径，既可直接双击 `index.html`（`file://` 协议）离线完整浏览，也可直接上传任意静态托管平台或 Nginx 服务器部署至 `https://jichango.top`。

## 核心特点

- **零构建步骤、零框架负担**：无 Node.js / npm / 打包器依赖，修改 HTML 或 CSS 后刷新即生效，页面秒开。
- **100% 标准相对路径**：所有 CSS、JS、图片和站内页面链接均使用 `css/style.css`、`../css/style.css`、`recommend/index.html` 等相对路径，杜绝 `/` 根绝对路径，保证 `file://` 本地双击与线上部署完全一致。
- **离线+在线双可用站内搜索与标签筛选**：通过纯原生 `js/search-data.js` 提供本地检索，避免 `file://` 协议下的 `fetch` 跨域限制。
- **完整 SEO / GEO 元信息**：独立 `title`、`meta description`、`canonical`（`https://jichango.top/...`）、Open Graph、JSON-LD 结构化数据、`robots.txt` 与 `sitemap.xml`。

## 目录结构

```text
├── index.html                  # 首页（双击即可直接浏览全站）
├── 404.html                    # 404 错误页
├── robots.txt                  # 搜索引擎抓取规则
├── sitemap.xml                 # 站点地图
├── favicon.svg                 # 站点图标
├── css/style.css               # 唯一原生全局响应式样式表
├── js/
│   ├── main.js                 # 移动端导航折叠脚本（< 1KB）
│   └── search-data.js          # 全站搜索与标签索引数据
├── images/                     # SVG Logo、默认 OG 图与各栏目配图
├── recommend/                  # 机场推荐栏目与文章
├── ranking/                    # 机场排行栏目与文章
├── reviews/                    # 机场测评栏目与文章
├── knowledge/                  # 知识库栏目与文章
├── guides/                     # 使用教程栏目与文章
├── blog/                       # 博客文章栏目与文章
├── tags/index.html             # 标签索引与筛选页
├── search/index.html           # 站内搜索页
├── about/index.html            # 关于我们
├── contact/index.html          # 联系我们
├── privacy/index.html          # 隐私说明
└── templates/
    └── article-template.html   # 新增文章用纯 HTML 模板
```

## 本地预览与上线部署

- **本地预览**：直接双击根目录的 `index.html` 即可在浏览器中完整点击跳转、查看样式与图片、使用搜索与标签筛选。
- **Cloudflare Pages / Vercel / GitHub Pages**：直接绑定仓库，**无需填写构建命令**，发布目录设为仓库根目录 `.` 即可。
- **Nginx 自有服务器**：将整个目录文件上传至站点根目录（如 `/var/www/jichango.top`），配置 `index index.html;` 与 `error_page 404 /404.html;` 即可秒开上线。

## 日常新增文章步骤

1. 复制 `templates/article-template.html` 到对应栏目目录（如 `blog/new-post.html`）并编辑标题、正文、`canonical` 和更新日期。
2. 在对应栏目的 `index.html` 中添加一张文章卡片链接。
3. 在 `js/search-data.js` 与 `sitemap.xml` 中追加该文章条目。
