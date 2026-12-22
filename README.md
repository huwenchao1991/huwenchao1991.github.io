# 胡文超 · Wenchao Hu

[访问个人主页](https://huwenchao1991.github.io/) · [项目](https://huwenchao1991.github.io/#projects) · [论文](https://huwenchao1991.github.io/#papers) · [关于我](https://huwenchao1991.github.io/#about)

使用 Astro、TypeScript、CSS 和 Markdown 构建的静态个人网站。页面和插图在构建时生成，无需第三方字体或分析服务。

## 预览与构建

使用 Node.js 24 的最新维护版本。在仓库根目录运行以下命令安装依赖、启动本地预览。

```sh
npm ci
npm run dev
```

运行 `npm run build` 生成 `dist/`，再运行 `npm run preview` 检查构建结果。也可以直接在浏览器中打开 `dist/index.html` 离线浏览。

## 更新内容

| 内容 | 文件 |
| --- | --- |
| 首页简介和关于我 | `src/pages/index.astro` |
| 邮箱、GitHub、教育与工作经历、论文与 arXiv 链接 | `src/data/ai_content.ts` |
| 本站提供的论文 PDF | `public/papers/` |
| 项目介绍与 GitHub 仓库链接 | `src/content/projects/` |
| 简刻的图标与界面截图 | `public/jianke/` |
| 拾影的图标与界面截图 | `public/shiying/` |
| 文章 | `src/content/notes/` |
| 页面样式 | `src/styles/site.css` |
| 声波和项目插图 | `src/scripts/ai_signal.js` 和 `src/components/ai_Art.astro` |

项目与文章目录为空时，首页和导航自动隐藏对应栏目，也不会生成空的列表页。以后在对应目录新建英文短文件名的 `.md` 文件，重新构建即可显示该栏目。首页各展示前三条，`order` 越小越靠前。

文件开头用两行 `---` 包裹 YAML 元数据，正文写在第二行分隔符之后。文章和项目都需要 `title`、`summary`、`category`、`order` 字段。项目还需提供 `organization` 和 `period`，时间范围写成带引号的字符串。

在每个项目的 `github` 字段填入完整的仓库地址，例如 `https://github.com/huwenchao1991/ShiYing`。首页、全部项目页和详情页共用该地址。首页个人资料和页脚的 GitHub 链接仍指向个人账号。

应用项目可参考 `src/content/projects/jianke.md`，用 `icon` 和 `screens` 指定图标和三张截图的相对路径。横版截图可参考 `shiying.md`，设置 `screenLayout: landscape` 后，首页卡片会展示第一张横图。图片存放在 `public/` 下，路径省略 `public/` 前缀。普通项目可用 `art` 选择插图，选项有 `branch`、`watch`、`spectrum`、`stack` 或 `mobile`。

论文标题优先链接至已核实的 arXiv 摘要页，其余链接到期刊或会议页面。将论文文件放进 `public/papers/`，在对应条目的 `pdf` 字段中填写文件名，构建后即可从网页打开 PDF。

## GitHub Pages

推送到 `main` 后，[GitHub Actions](https://github.com/huwenchao1991/huwenchao1991.github.io/actions/workflows/ai_pages.yml) 按照 [发布工作流](.github/workflows/ai_pages.yml) 安装锁定的依赖、构建网站，并将 `dist/` 部署到 GitHub Pages。也可在 Actions 页面选择 `main` 手动运行。

仓库只维护源码和静态资源。构建结果、依赖和本地环境文件由 `.gitignore` 排除。
