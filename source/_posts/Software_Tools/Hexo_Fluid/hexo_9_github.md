---
title: Hexo · 09 源码放 main，网页放 gh-pages
date: 2026-12-19 10:42:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, GitHub]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_9_Github/
math: true
---

用同一个 GitHub 仓库保存两份内容。main 存 Markdown、配置和依赖清单。gh-pages 存浏览器可以直接访问的网页。

<!-- more -->

## 1. 建仓库，设置发布目标

下文把 USER 换成 GitHub 用户名。创建名为 `USER.github.io` 的空公开仓库，不勾选初始化文件。这个名称对应用户主页，根路径为 `/`。普通项目仓库的站点地址还要包含仓库名。

在 Website 中执行 `npm install hexo-deployer-git`，把部署插件记入项目依赖。修改 `_config.yml` 中对应的字段。本站初始保留空的部署类型，填好自己的仓库后再启用。

```yaml
url: https://USER.github.io
root: /
deploy:
  type: git
  repo: https://github.com/USER/USER.github.io.git
  branch: gh-pages
```

`url` 决定站点对外地址，`repo` 指定发布仓库，`branch` 指定网页分支。先推送 main，保证源码分支先建立。

## 2. 忽略本机生成的内容

根目录 `.gitignore` 写入以下规则。

```text
node_modules/
public/
.deploy_git/
db.json
*.log
.env
```

前三项分别是依赖、静态输出、部署工作目录。后面排除缓存、日志和本机环境变量。已经被 Git 跟踪的文件不会自动取消跟踪。保留 package-lock.json 和 scripts/，否则新电脑可能无法复现本站。

## 3. 首次推送源码

```bash
git init -b main
git add .
git status
git commit -m "Create Fluid site"
git remote add origin https://github.com/USER/USER.github.io.git
git push -u origin main
```

先建立 main，再暂存并检查清单，确认没有依赖目录和敏感文件后提交。最后两行登记仓库地址、上传源码并设置上游。已有仓库跳过初始化和已完成的关联步骤，详见 [Git 首次推送](/posts/Software_Tools/Git/Git_1/)。

## 4. 发布网页

```bash
hexo clean
hexo g
hexo d
```

清理旧输出，生成 public，再由 deploy 命令将静态文件发布到 gh-pages。之后也可用 `hexo d -g` 先生成再部署。插件可能重写发布分支历史，避免手动编辑 gh-pages 或将它合回 main。

在 GitHub 仓库的 Settings → Pages 中选择 Deploy from a branch，分支选 gh-pages，目录选 /(root)，保存。发布完成后打开 `https://USER.github.io/`，检查文章、图片和公式。

## 5. 以后每次写文章

1. 在 main 上运行 `git pull --ff-only` 同步源码，`hexo s` 预览。
2. 保存后执行 `git add .`、`git status`、`git commit -m "Update notes"` 和 `git push`，依次暂存、检查、提交、同步源码。
3. 准备上线时再执行 `hexo d -g`。仅备份草稿可省略部署。换电脑前先确认源码已推送。

参考 [Hexo Git 部署](https://hexo.io/docs/one-command-deployment) 与 [GitHub Pages 发布来源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 核对本轮发布范围

$$
N_{\rm pending}=N_{\rm edited}-N_{\rm published}=5-3=2\tag{1}\label{eq:hexo-9-github}
$$

由式 $\eqref{eq:hexo-9-github}$ 可知，若本轮修改了 5 篇，其中 3 篇已经上线，还有 2 篇需要发布。即使 main 已经推送，也要运行部署命令才能更新网页。

---

上一节 [08 本地菜单依赖、文章配图与友链图片 404](/posts/Software_Tools/Hexo_Fluid/Hexo_8_Assets/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [10 在另一台电脑恢复站点](/posts/Software_Tools/Hexo_Fluid/Hexo_10_Multi/)
