---
title: Hexo · 10 在另一台电脑恢复站点
date: 2026-12-19 10:41:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, Git]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_10_Multi/
math: true
---

两台电脑同步 main 即可。新电脑先安装 Node.js 和 Git，尽量使用与原电脑相同的 Node.js 主版本。下面用 npx 调用项目内的 Hexo。

<!-- more -->

## 1. 电脑上没有 Website

```bash
git clone -b main https://github.com/USER/USER.github.io.git Website
cd Website
npm ci
npx hexo s
```

`-b main` 指定检出源码分支，末尾 Website 是本地目录名。进入目录后，`npm ci` 按 package-lock.json 恢复依赖，最后启动预览。已有站点无须再 init，也不要从 gh-pages 恢复源码。

## 2. 已经有 Website

在 Website 内先检查工作区和上游。

```bash
git status -sb
git remote -v
git branch -vv
git pull --ff-only
npm ci
npx hexo clean
npx hexo g
npx hexo s
```

确认目录干净、地址正确、当前为跟踪 origin/main 的 main 后再运行第四行。若分支分叉或只有普通文件夹，先看 [Git 已有项目同步](/posts/Software_Tools/Git/Git_3/)。

`npm ci` 会替换 node_modules，锁文件与清单不一致时会报错。先确认取回同一提交中的两个文件。老项目没有锁文件可运行 `npm install` 生成并提交。仅改文章且环境正常时可跳过重装和清理，直接启动预览。

最后三行依次清理缓存、生成网页、启动服务。确认正常后按[双分支发布流程](/posts/Software_Tools/Hexo_Fluid/Hexo_9_Github/)操作，同一时间只从一台电脑发布。

参考 [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci)。

## 检查恢复后的分类页

$$
N_{\rm missing}=N_{\rm expected}-N_{\rm found}=31-31=0\tag{1}\label{eq:hexo-10-multi}
$$

由式 $\eqref{eq:hexo-10-multi}$ 可知，按 31 个预期子类逐个检查，若全部存在，则没有缺页。还应抽查 VS Code 的配图和正文中的公式跳转。

---

上一节 [09 源码放 main，网页放 gh-pages](/posts/Software_Tools/Hexo_Fluid/Hexo_9_Github/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/)
