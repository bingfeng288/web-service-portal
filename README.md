# web-service-portal · 艾可建站（Echo）个人门户网站

艾可建站（Echo）个人一站式数字服务门户：门户网站设计、SEO 优化、域名注册、网站搭建、软件测试，并提供面向 AI 搜索的 GEO（生成式引擎）优化。

- 主站（线上）：https://q20pkrq8xzn7v.space.mcode.cn
- GitHub Pages 镜像：https://bingfeng288.github.io/web-service-portal/
- 联系电话 / 微信：18336972050（同号）
- 邮箱：a736348762@163.com

## 站点结构（5 个可独立索引页面）

| 路径 | 页面 | 主要关键词 |
|---|---|---|
| `/index.html` | 首页 | 艾可建站、网站建设、SEO 优化 |
| `/services.html` | 服务 | 门户网站设计、域名注册、网站搭建、软件测试 |
| `/seo-geo.html` | SEO · GEO | SEO 优化、GEO 优化、百度收录、AI 引用 |
| `/process.html` | 合作流程 | 建站流程、交付清单、源码交付 |
| `/about.html` | 关于 · 联系 | 艾可建站联系方式、常见问题 |

每页拥有独立的 title / description / keywords / canonical / Open Graph，以及独立的 JSON-LD 结构化数据（首页与关于页为 ProfessionalService + FAQPage，服务页为 ItemList + Service，SEO 页为 Service + FAQPage，流程页为 HowTo，含 BreadcrumbList）。

## 仓库目录

```
.
├── src/                    站点源码（改这里）
│   ├── index.html          首页
│   ├── services.html       服务页
│   ├── seo-geo.html        SEO / GEO 优化页
│   ├── process.html        合作流程与交付清单页
│   ├── about.html          关于与联系页
│   ├── assets/
│   │   ├── site.css        全站样式（米白 + 墨绿配色）
│   │   ├── app.js          交互：移动导航、滚动显现、复制微信号、导航高亮
│   │   └── fonts/          Outfit / DM Serif Display / JetBrains Mono 拉丁子集
│   ├── fonts.css           自托管字体 @font-face 声明
│   ├── favicon.svg         站点图标（E 字母标）
│   ├── og-image.png        1200×630 分享图
│   ├── robots.txt          爬虫规则：放行百度、搜狗、头条与主流 AI 爬虫
│   ├── sitemap.xml          站点地图（5 个 URL）
│   ├── llms.txt            给大模型读的站点说明与站点地图
│   ├── llms-full.txt       完整版说明
│   └── manifest.webmanifest  PWA 清单
├── docs/                   构建产物 = GitHub Pages 发布目录（含 .nojekyll）
├── build.js                构建脚本：内联字体、替换图标与站点地址、生成 sitemap
├── tools/og.py             生成 OG 分享图（Python + Pillow）
├── tools/fonts.py          下载并自托管拉丁字体子集
├── tools/baidu_push.py     百度普通收录 API 推送脚本
└── .github/workflows/      GitHub Pages 工作流（当前需手动添加，见下文）
```

## 本地构建与发布

```bash
node build.js                                  # 构建到 dist/
python3 tools/og.py                            # 重新生成 OG 分享图
SITE_URL=https://你的域名 node build.js        # 写入绝对 URL（canonical / og / sitemap / robots）
```

构建没有 npm 依赖，只需要 Node 14+。所有页面在同一目录下，相对链接互相引用，可直接双击打开或整目录部署。

## 搜索收录

**站点侧已完成的配置**：静态 HTML（百度对 JS 渲染支持有限，因此内容全部写在 HTML 里）、唯一 H1 与语义标题层级、每页独立 meta 与结构化数据、sitemap.xml、robots.txt 显式放行 Baiduspider / Sogou web spider / ToutiaoSpider / 360Spider / Yisouspider 与主流 AI 爬虫、自托管字体（无第三方 CDN 依赖）、移动端适配、llms.txt 与 llms-full.txt。

**百度主动提交**（需要站点在百度搜索资源平台完成验证并拿到 token）：

```bash
BAIDU_TOKEN=你的token python3 tools/baidu_push.py          # 推送 sitemap 中全部 URL
BAIDU_TOKEN=你的token python3 tools/baidu_push.py https://.../services.html   # 推送指定 URL
```

站点验证若选择文件验证方式，把百度给出的 `baidu_verify_xxxxx.html` 放到 `src/` 目录，`node build.js` 会自动把它发布到站点根目录。

**排名与收录的现实预期**：平台子域名（新域名、无外链、处于搜索引擎观察期）短期内难以在品牌词上有排名。真正起决定作用的是自有备案域名 + 多页结构 + 持续外链与内容更新，本仓库已把"多页结构"这一项做完。

## 部署

**当前状态：GitHub Pages 已开启**，Source 为 `main` 分支的 `/docs` 目录（`docs/.nojekyll` 已包含，不会被 Jekyll 处理）。
访问地址：https://bingfeng288.github.io/web-service-portal/

**MCode 托管平台（主域）**
把本地 `dist/` 作为构建产物发布，域名由平台生成；当前主域地址见上文。

**关于 `.github/workflows/deploy-pages.yml`**
本仓库由 API 推送，令牌仅含 `public_repo` 权限、没有 `workflow` 权限，GitHub 会拒收包含工作流文件的提交，因此该文件未随本次提交进入仓库。仓库已通过「main 分支 + /docs 目录」托管 Pages，不依赖工作流。

如需改用 GitHub Actions 部署（每次 push 自动构建发布），在仓库里新建 `.github/workflows/deploy-pages.yml`，内容如下：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Build site
        env:
          SITE_URL: https://bingfeng288.github.io/web-service-portal/
        run: node build.js
      - name: Publish docs/
        run: |
          rm -rf docs
          cp -r dist docs
          touch docs/.nojekyll
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

然后在 Settings → Pages 把 Source 改为 **GitHub Actions**。

**主域与镜像的关系**
主站在 MCode 托管平台，GitHub Pages 为公开镜像。两处的 `canonical`、`og:url` 与 `sitemap.xml` 均指向主域，避免搜索引擎把同一内容当成两个站点重复收录。

## SEO / GEO 说明

- **SEO**：每页独立 meta 与结构化数据、语义标题层级、sitemap、robots、移动端适配、自托管字体。
- **GEO**：JSON-LD（ProfessionalService / LocalBusiness + WebSite + FAQPage + ItemList + HowTo + BreadcrumbList）、服务目录 OfferCatalog、llms.txt 与 llms-full.txt（含站点地图）、FAQ 结构化数据、页面与页脚与结构化数据与 llms.txt 四处联系方式完全一致、robots.txt 放行主流 AI 爬虫。
- 站内所有联系方式（18336972050、a736348762@163.com）在页面、页脚、结构化数据与 llms.txt 中保持一致，便于搜索引擎与 AI 引擎交叉核对。

## 内容维护提示

站内不包含未经证实的客户案例、评分与统计数字；修改文案时保持「名称 / 电话 / 邮箱 / 服务范围」四处同步，是 GEO 有效性的关键。