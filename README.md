# 灵感陈列室

用 Astro 搭建的 **AI 生成 HTML 小作品聚合站**。首页用响应式卡片网格展示所有作品，点击卡片即可打开作品；项目是纯静态输出，不引入 React、Vue 等前端框架，可以直接部署到 GitHub Pages。

- 线上地址：<https://carreyda.github.io/pages/>
- 目标仓库：<https://github.com/carreyda/pages>（由当前 `git remote` 识别）
- 技术栈：Astro 7（`output: 'static'`）+ 原生 CSS + 原生 JavaScript

## 功能

- 响应式卡片网格：桌面三列、平板两列、手机单列
- 首页显示作品总数，每张卡片有编号、封面、标题、简介、标签和日期
- 原生 JS 实现的**即时搜索**和**标签筛选**：多个空格分隔的关键词按“同时包含”匹配，搜索范围为标题、简介和标签
- 没有作品时显示友好的空状态和使用指引；筛选没有结果时也有单独提示和“重置筛选”
- 作品封面可以放真实页面截图（当前四件作品都已配上）；没有截图时使用 4 套内置抽象插画，按顺序自动轮换，也可以在数据里指定 `theme`
- 已收录四件作品：
  - 「纸上旅行」：一座立体的纸艺互动车站，可以搭小火车选择目的地，逛展览馆、护照和邮局；它是单文件作品，CSS、JavaScript 与图片全部内嵌在 HTML 中
  - 「事件循环小工厂」：一座手绘等距视角的 JavaScript 工厂，跟着包裹在调用栈、Web APIs、微任务和宏任务队列间流转，一步步看懂事件循环；支持自动播放、单步、暂停、重置和状态图，同样是单文件作品
  - 「身体里的工厂：消化之旅」：一张手绘等距消化工厂图纸，跟着一口饭团从口腔出发，经过食道、胃、小肠、大肠，直到完成吸收与回收；支持自动播放、单步、暂停、重置和状态图
  - 「身体里的工厂：疫苗特训」：一座手绘免疫训练基地，陪一支疫苗经历抗原呈递、B 细胞扩增、抗体生产和免疫记忆，再看身体如何应对真正的病毒来袭；同样支持自动播放、单步、状态图和抗体曲线示意

## 环境要求

- **Node.js `>=22.23.4`**（这是当前使用的 Astro 7 的最低要求；推荐与部署工作流一致的 **Node.js 24**）
- **npm `>=9.6.5`**（推荐使用 Node 24 自带的 npm）
- 项目已提供 `.nvmrc`（内容为 `24`）；使用 nvm 时可以先执行 `nvm use`
- 首次部署前需要有一个 GitHub 仓库，以及能推送到该仓库的本地 Git 凭据；本项目不保存也不索要任何 token

## 本地预览

```bash
# 1. 安装依赖（会生成 package-lock.json，建议一起提交以固定依赖）
npm install

# 2. 启动开发服务器
npm run dev
```

打开终端输出的地址。默认端口为 `4321`，因为 `base` 是 `/pages`，本地地址通常是：

<http://localhost:4321/pages/>

直接访问 `http://localhost:4321/` 可能显示 404，这是正常的。端口被占用时，以终端实际输出的地址为准。

检查生产构建：

```bash
npm run build     # 产物输出到 dist/
npm run preview   # 预览 dist/ 中的生产版本，路径仍带 /pages/
```

不要直接双击 `dist/index.html` 用 `file://` 打开，资源路径会不正确。`dist/` 已被 `.gitignore` 忽略，**不要提交它**。

## 目录结构

```text
.
├─ .github/workflows/deploy.yml   # push main 或手动触发时构建并部署到 GitHub Pages
├─ public/
│  ├─ favicon.svg                 # 站点图标
│  ├─ covers/
│  │  ├─ paper-travel.jpg         # 「纸上旅行」的首页卡片封面（1280 × 800）
│  │  ├─ event-loop.jpg           # 「事件循环小工厂」的首页卡片封面（1280 × 800）
│  │  ├─ digestion.jpg            # 「身体里的工厂：消化之旅」的首页卡片封面（1280 × 800）
│  │  └─ vaccine.jpg              # 「身体里的工厂：疫苗特训」的首页卡片封面（1280 × 800）
│  └─ demos/
│     ├─ paper-travel/            # 「纸上旅行」
│     │  └─ index.html            # 单文件入口，样式、脚本和图片均已内嵌
│     ├─ event-loop/              # 「事件循环小工厂」
│     │  └─ index.html            # 单文件入口，样式、脚本和图片均已内嵌
│     ├─ digestion/               # 「身体里的工厂：消化之旅」
│     │  └─ index.html            # 单文件入口，内嵌字体、样式、脚本与手绘插画
│     └─ vaccine/                 # 「身体里的工厂：疫苗特训」
│        └─ index.html            # 单文件入口，内嵌字体、样式、脚本与手绘插画
├─ src/
│  ├─ components/WorkCard.astro   # 作品卡片
│  ├─ data/works.ts               # ★ 首页唯一数据源：在这里登记作品
│  ├─ layouts/BaseLayout.astro    # HTML 骨架，用 BASE_URL 生成 favicon 地址
│  ├─ pages/index.astro           # 聚合首页与搜索/筛选逻辑
│  └─ styles/global.css           # 全站基础样式与设计变量
├─ astro.config.mjs               # site、base、静态输出配置
├─ package.json                   # 只有 astro 一个运行依赖
├─ tsconfig.json
├─ .nvmrc
└─ .gitignore
```

## 如何新增作品

### 1. 放入作品目录与全部资源

在 `public/demos/` 下新建一个**英文短名**目录，入口文件名必须是 `index.html`：

```text
public/demos/my-tool/
├─ index.html
├─ style.css
├─ app.js
└─ images/
   └─ cover.png
```

把作品用到的 CSS、JS、图片、字体、音频、JSON 数据等一起放进这个目录。`public/` 下的文件会原样复制到构建产物，不会经过 Astro 的页面处理，所以不需要改写 HTML 结构。

**资源路径必须使用相对路径**，这样部署在 `/pages/` 子路径下才不会 404：

```html
<!-- 推荐：相对于当前 HTML 文件 -->
<link rel="stylesheet" href="./style.css" />
<script src="./app.js" defer></script>
<img src="./images/cover.png" alt="封面" />

<!-- 不要这样写：/ 开头会从域名根目录找，丢失 /pages 前缀 -->
<link rel="stylesheet" href="/style.css" />
<img src="/demos/my-tool/images/cover.png" alt="封面" />
```

CSS 里的 `url(/images/bg.png)` 也应改为相对 CSS 文件的 `url("./images/bg.png")`；JS 里的 `fetch('/data.json')` 改用相对当前页面的 `fetch('./data.json')`。如果作品页面内部有嵌套路由，请按实际层级使用 `../`。外部 CDN 的绝对地址不受影响。

> 所有作品都放在 `public/demos/`，**不要**直接放进 `src/pages/`，否则会被当成站点路由处理，容易和首页的 base 路径混淆。

### 2. 在 `src/data/works.ts` 里登记

这是首页唯一的数据源。在 `works` 数组里追加一条记录：

```ts
{
  title: '我的小工具',
  description: '一两句话说明它能做什么、怎么玩。',
  path: 'demos/my-tool/',
  tags: ['工具', '效率'],
  date: '2026-12-17',
  theme: 'cobalt',
  // cover: 'covers/my-tool.jpg', // 可选：想用真实截图时填写，路径相对 public/
},
```

| 字段 | 是否必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 卡片标题 |
| `description` | 是 | 卡片简介，也参与搜索 |
| `path` | 是 | 相对 `public/` 的作品目录，例如 `demos/my-tool/`；**不要**以 `/` 开头，也**不要**手写 `/pages` 或仓库名。首页会自动补上入口 `index.html`，再用 `import.meta.env.BASE_URL` 拼成 `/pages/demos/my-tool/index.html`，所以开发服务器、预览和生产环境都能打开 |
| `tags` | 否 | 字符串数组；新标签会自动出现在筛选栏，大小写不敏感、自动去重 |
| `date` | 否 | 形如 `YYYY-MM-DD`，卡片上显示为 `YYYY.MM.DD` |
| `theme` | 否 | 封面配色：`tangerine`（橘）、`cobalt`（钴蓝）、`lime`（青柠绿）、`lilac`（丁香紫）；不填按顺序轮换 |
| `cover` | 否 | 自定义封面截图，路径相对 `public/`（例如 `covers/my-tool.jpg`），首页会用 `BASE_URL` 拼接。填写后优先于 `theme`；建议使用 16:10 的 JPG/WebP/PNG，并控制在几百 KB 以内 |

首页会自动显示作品数量、标签和卡片。没有准备封面图时，站点会生成抽象插画；想展示真实效果，可以在 `public/covers/` 放一张截图并填写 `cover`。保存后运行 `npm run dev` 即可看到效果，再运行 `npm run build` 确认构建通过。

### 3. 当前收录的作品

当前 `works.ts` 中有四条记录：

- 「纸上旅行」对应 `public/demos/paper-travel/index.html`，标题取自页面的 `<title>`，简介与标签根据页面内容整理。
- 「事件循环小工厂」对应 `public/demos/event-loop/index.html`，首页标题是原页面标题 `The Event Loop · a tiny JavaScript factory` 的意译，简介与标签根据页面正文整理。页面是英文的，除了内嵌的全部样式、脚本、SVG 和图片，只引用了 Google Fonts 和几个说明来源的外部链接；字体加载失败时会使用系统字体，不影响交互。
- 「身体里的工厂：消化之旅」对应 `public/demos/digestion/index.html`，标题和简介整理自原页面的 `身体里的工厂 · 第 1 集：一顿饭的消化之旅` 与正文；页面用可播放、可单步的消化流程，把饭团经过口腔、食道、胃、小肠、大肠到排出的过程画成一座手绘工厂。
- 「身体里的工厂：疫苗特训」对应 `public/demos/vaccine/index.html`，标题和简介整理自原页面的 `身体里的工厂 · 第 2 集：一支疫苗的免疫特训` 与正文；页面用可播放、可单步的免疫流程，讲解疫苗如何训练身体产生抗体与免疫记忆，并附有抗体曲线示意。
- 四件作品都是单文件 HTML，没有需要额外拷贝的同级资源文件，也无需改写资源相对路径。「纸上旅行」原样归档；「事件循环小工厂」保留全部原有内容，只在 `<head>` 中补充了一行指向站点图标的相对路径引用。「消化之旅」和「疫苗特训」同样保留原页面的全部文字、内嵌字体、样式、脚本与插画，只在各自归档副本的 `<head>` 中补充了这一行 `../../favicon.svg` 相对路径引用，避免部署在 `/pages/` 子路径时浏览器自动请求域名根目录的 `/favicon.ico` 出现 404。
- 前两件作品的展示日期按归档当天记为 `2026-12-18`，后两件记为 `2026-12-19`；日期仅用于展示，可改为实际发布日期。
- 以上标题、简介、标签和日期都可以随时在 `works.ts` 中调整。

以后新增作品仍按上面的步骤 1、2 操作；如果把 `works` 清空为 `[]`，首页会显示“还没有作品”的友好空状态，不会报错。

### 4. 提交并推送

```bash
npm run build
git add .
git commit -m "feat: add my-tool"
git push origin main
```

推送后 GitHub Actions 会自动重新构建部署，不需要提交 `dist/`。

## 部署到 GitHub Pages

### 仓库与路径配置

`astro.config.mjs` 已按当前仓库设置：

```js
export default defineConfig({
  site: 'https://carreyda.github.io',
  base: '/pages',
  output: 'static',
});
```

- 仓库名为 **`carreyda.github.io`** 时：`site: 'https://carreyda.github.io'`，`base: '/'`
- 其他仓库名（当前是 `pages`）：`site: 'https://carreyda.github.io'`，`base: '/仓库名'`（当前为 `'/pages'`）
- 如果以后改了用户名或仓库名，请同时修改 `site`、`base`，以及 README 中的地址

站点里的卡片链接由 `import.meta.env.BASE_URL` 拼接，并显式指向作品目录下的 `index.html`（例如 `/pages/demos/paper-travel/index.html`）；样式、脚本、图标等静态资源也走带 base 的路径。因此项目站点路径是：

<https://carreyda.github.io/pages/>

### 自动部署工作流

`.github/workflows/deploy.yml` 已配置：

- 触发条件：推送到 `main` 分支，或在 Actions 页面手动运行 `workflow_dispatch`
- 权限：`contents: read`、`pages: write`、`id-token: write`
- 构建：`actions/checkout@v7` + `withastro/action@v6`（Node 24），由 action 执行依赖安装、构建并上传 Pages 产物
- 部署：`actions/deploy-pages@v5`
- 并发组 `pages`，`cancel-in-progress: false`，避免多个发布互相覆盖

### 首次部署的完整步骤

> 当前仓库已经完成首次部署：`main` 已推送，**Settings → Pages → Source** 已选择 **GitHub Actions**，工作流已成功运行，线上地址见上。以后只需提交并推送 `main`，会自动触发部署；以下步骤供新仓库或重新配置时参考。

1. **确认本地仓库与分支**。当前工作区已识别到远程 `origin` 为 `https://github.com/carreyda/pages.git`，分支为 `main`。在 GitHub 上确保存在这个仓库（不存在就新建一个空仓库，不要勾选自动生成 README、`.gitignore` 或 License，避免和本地文件冲突）。
2. **提交并推送本地代码**。确认文件后自己运行：

   ```bash
   git add .
   git status              # 检查将要提交的文件，确认没有 node_modules/、dist/
   git commit -m "chore: scaffold Astro gallery for GitHub Pages"
   git push -u origin main
   ```

   如果 `git push` 提示需要登录，按 Git/GitHub 的常规方式配置 SSH key 或使用 GitHub CLI 登录，不要把 token 写进仓库或发给任何人。
3. **允许 GitHub Actions 并设置 Pages 来源**。打开仓库页面，进入 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**（不是 Deploy from a branch）。这是首次部署必须手动确认的一步，否则部署任务可能报 Pages 未启用或环境不可用。
4. **检查 Actions 权限**。在 **Settings → Actions → General** 确认 Actions 已启用，允许仓库运行工作流。若组织策略限制，需要允许本工作流申请 `pages: write` 与 `id-token: write`。
5. **等待部署完成**。推送 `main` 会自动触发名为 **Deploy to GitHub Pages** 的工作流；也可在仓库 **Actions** 页面选择它，点击 **Run workflow** 手动触发（手动触发前提是工作流文件已经在默认分支上）。首次运行耐心等待，确认 `build` 和 `deploy` 两个 job 都是绿色。
6. **访问站点**。部署成功后，在 Actions 的运行详情或部署 job 输出中可以看到 `page_url`；当前地址为 <https://carreyda.github.io/pages/>。建议首次打开时顺手检查全部作品卡片，以及每件作品页面的样式、脚本和交互是否正常加载。
7. **如果部署 job 报环境保护错误**（例如提示 `github-pages` 环境不允许该分支部署），进入仓库 **Settings → Environments → github-pages**，在 Deployment branches 中允许 `main` 分支后重新运行工作流。个人仓库通常会自动创建并放行。

## 常见问题

### 本地样式正常，线上 CSS/JS/图片却 404

依次检查：

1. 资源引用是否写成了 `/style.css`、`/images/a.png` 这类**根绝对路径**？部署在子路径 `/pages/` 下时会被解析到 `https://carreyda.github.io/style.css`，应改成 `./style.css` 或相对当前层级的路径。
2. 浏览器开发者工具的 Network 面板里 404 的 URL 是什么？正确地址应包含 `/pages/`。
3. 文件名大小写是否和代码一致？Windows 本地不区分大小写，GitHub Actions 的 Linux 环境区分。
4. 资源是否确实在 `public/demos/<短名>/` 下、构建后是否出现在 `dist/demos/<短名>/` 下？修改目录或改名后要同步修改 `works.ts` 的 `path`。
5. 如果改过 `base`，确认它和当前访问路径一致。

### 首页能打开，但点击卡片 404

- `path` 必须是相对 `public/` 的目录并以 `/` 结尾，例如 `demos/my-tool/`，不要带前导 `/`，也不要写 `public/` 或 `/pages/`。
- 该目录下必须有 `index.html`。首页会自动补上这个入口文件名；如果你在 `path` 里已经写了 `.html` 文件路径，首页会原样使用，不再追加。
- 如果刚改了仓库名，确认 `astro.config.mjs` 的 `base` 已更新并重新推送。

### 工作流没有自动运行

- 确认推送的是 `main` 分支，且工作流文件位于默认分支的 `.github/workflows/deploy.yml`。
- 确认仓库 **Settings → Actions → General** 允许 Actions；fork 的仓库默认可能不启用，需要手动启用。
- 手动运行 `workflow_dispatch` 时，工作流文件必须已经存在于默认分支；首次先推送，之后才能手动触发。

### Pages 部署报权限、来源或环境错误

- 重新确认 **Settings → Pages → Build and deployment → Source** 选的是 **GitHub Actions**。
- 确认工作流顶层包含 `contents: read`、`pages: write`、`id-token: write`，且组织/仓库策略没有禁用这些权限。
- 检查 **Settings → Environments → github-pages** 的 Deployment branches 是否允许 `main`；必要时放宽后重跑工作流。
- 到仓库 **Actions** 页面点进失败的运行，展开具体报错日志定位是构建失败还是部署失败。

### 本地 `npm install` 报 Node 版本不满足

升级到 Node.js 24（或至少 `>=22.23.4`）和 npm `>=9.6.5`，在本项目目录执行 `nvm use`（使用 nvm 时）后删除旧依赖再重装：`npm install`。可用 `node -v`、`npm -v` 检查版本。Node 版本过低时还可能看到 `EBADENGINE` 警告或 Astro 的语法/API 报错。

### 搜索或筛选找不到作品

- 搜索只查首页作品数据里的 `title`、`description`、`tags`，不会进入作品 HTML 内部搜索；请到 `src/data/works.ts` 调整文案或标签。
- 搜索不区分大小写，用空格分隔的多个关键词需要**同时**出现在标题/简介/标签里（AND 匹配）；按退格清空输入或点清除按钮即可恢复。
- 标签筛选是精确匹配，点“全部”或“重置筛选”恢复全部作品；搜索和标签可以叠加使用。
- 筛选状态下卡片数量会变成“当前显示 · 共 XX 件”，清空条件后恢复总数。

### 改了 `works.ts` 线上没变化

确认修改已提交并推送到 `main`，并且最新一次 **Deploy to GitHub Pages** 工作流成功；Pages 可能有短暂缓存，稍等后强制刷新（Ctrl+F5）。本地运行 `npm run build` 可先排除构建错误。`dist/` 不提交到仓库，线上文件由 GitHub Actions 每次重新生成。

### 端口被占用或想换端口

以 `npm run dev` 终端输出为准，或临时指定端口：

```bash
npm run dev -- --port 4322
npm run preview -- --port 4322
```

### 想把站点部署到根路径或自定义域名

把仓库改名为 `carreyda.github.io` 后，将 `astro.config.mjs` 的 `base` 改为 `'/'`，其他依赖 base 的链接无需手改。使用自定义域名时，在 GitHub Pages 设置里配置 Custom domain 和 DNS，并按实际访问路径调整 `site` 与 `base` 后重新部署。
