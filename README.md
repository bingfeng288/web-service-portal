# web-service-portal · 建站服务个人门户网站

个人一站式数字服务门户：门户网站设计、SEO 优化、域名注册、网站搭建、软件测试，并提供面向 AI 搜索的 GEO（生成式引擎）优化。

- 线上地址（主域）：https://q20pkrq8xzn7v.space.mcode.cn
- 联系电话 / 微信：18336972050（同号）
- 邮箱：a736348762@163.com

## 目录结构

```
.
├── src/                 站点源码（修改这里）
│   ├── index.html        页面结构 + SEO 元信息 + JSON-LD 结构化数据
│   ├── styles.css        全站样式（米白 + 墨绿配色）
│   ├── app.js            交互：移动导航、滚动显现、复制微信号、导航高亮
│   ├── fonts.css         自托管拉丁字体 @font-face 声明
│   ├── fonts/            Outfit / DM Serif Display / JetBrains Mono 拉丁子集
│   ├── favicon.svg       站点图标
│   ├── og-image.png      1200×630 分享图（Open Graph / Twitter Card）
│   ├── robots.txt        爬虫规则，显式放行主流 AI 爬虫（GEO）
│   ├── sitemap.xml       站点地图
│   ├── llms.txt          给大模型读的站点说明（llmstxt.org 规范）
│   ├── llms-full.txt     完整版说明
│   └── manifest.webmanifest  PWA 清单
├── dist/                构建产物（可直接部署的静态站，含 .nojekyll）
├── build.js              构建脚本：内联 CSS/JS 并复制静态资源
├── tools/og.py           生成 OG 分享图（Python + Pillow）
├── tools/fonts.py        下载并自托管拉丁字体子集
└── .github/workflows/    GitHub Pages 工作流（见下方说明，当前需手动添加）
```

## 本地构建

```bash
node build.js                                  # 使用相对路径构建
SITE_URL=https://你的域名 node build.js       # 写入绝对 URL（canonical / og / sitemap / robots）
python3 tools/og.py                            # 重新生成 OG 分享图
```

构建没有 npm 依赖，只需要 Node 14+。

## 部署

**当前状态：GitHub Pages 已开启**，Source 为 `main` 分支的 `/dist` 目录（`dist/.nojekyll` 已包含，不会被 Jekyll 处理）。
访问地址：https://bingfeng288.github.io/web-service-portal/

**关于 `.github/workflows/deploy-pages.yml`**
本次仓库由 API 推送，令牌仅含 `public_repo` 权限、没有 `workflow` 权限，GitHub 会拒收包含工作流文件的提交，因此该文件未随本次提交进入仓库。仓库已通过"分支 + /dist 目录"方式托管 Pages，不依赖工作流。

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
          SITE_URL: https://${{ github.repository_owner }}.github.io/${{ github.event.repository.name }}
        run: node build.js
      - name: Keep Pages artifact unprocessed by Jekyll
        run: touch dist/.nojekyll
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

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
主站在 MCode 托管平台（https://q20pkrq8xzn7v.space.mcode.cn），GitHub Pages 为公开镜像。两处 `canonical`、`og:url` 与 `sitemap.xml` 均指向主域，避免搜索引擎把同一内容当成两个站点重复收录。

## SEO / GEO 说明

- **SEO**：唯一 H1 与语义标题层级、title/description/canonical、Open Graph 与 Twitter 卡片、sitemap.xml、robots.txt、自托管字体（无第三方 CDN 依赖）。
- **GEO**：JSON-LD（ProfessionalService/LocalBusiness + WebSite + FAQPage，7 条问答与页面可见内容一致）、服务目录 OfferCatalog、llms.txt / llms-full.txt、FAQ 结构化数据、页面与页脚与结构化数据与 llms.txt 四处联系方式完全一致、robots.txt 显式放行 GPTBot / ClaudeBot / PerplexityBot / Google-Extended 等 AI 爬虫。
- 站内所有联系方式（18336972050、a736348762@163.com）在页面、页脚、结构化数据与 llms.txt 中保持一致，便于搜索引擎与 AI 引擎交叉核对。

## 内容维护提示

站内不包含未经证实的客户案例、评分与统计数字；修改文案时保持「名称 / 电话 / 邮箱 / 服务范围」四处同步，是 GEO 有效性的关键。
