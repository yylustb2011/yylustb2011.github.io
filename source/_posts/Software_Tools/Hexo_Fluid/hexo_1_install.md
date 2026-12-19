---
title: Hexo · 01 安装 Hexo 和 Fluid
date: 2026-12-19 10:50:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, Node.js]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_1_Install/
math: true
---

先搭一个能在本机打开的空站。下面按 Windows PowerShell 操作，目录名为 Website。已有本站源码时可直接看[多电脑同步](/posts/Software_Tools/Hexo_Fluid/Hexo_10_Multi/)。

<!-- more -->

## 本系列阅读顺序

- [01 安装 Hexo 和 Fluid](/posts/Software_Tools/Hexo_Fluid/Hexo_1_Install/)
- [02 离线安装缺包与依赖恢复](/posts/Software_Tools/Hexo_Fluid/Hexo_2_Npm/)
- [03 固定文章网址](/posts/Software_Tools/Hexo_Fluid/Hexo_3_Permalink/)
- [04 分类网址中的下划线为什么变成短横线](/posts/Software_Tools/Hexo_Fluid/Hexo_4_Slug/)
- [05 恢复首页、归档、分类和标签](/posts/Software_Tools/Hexo_Fluid/Hexo_5_Pages/)
- [06 两行主类与单列子菜单](/posts/Software_Tools/Hexo_Fluid/Hexo_6_Navigation/)
- [07 数学公式、对齐与引用](/posts/Software_Tools/Hexo_Fluid/Hexo_7_Math/)
- [08 本地菜单依赖、文章配图与友链图片 404](/posts/Software_Tools/Hexo_Fluid/Hexo_8_Assets/)
- [09 源码放 main，网页放 gh-pages](/posts/Software_Tools/Hexo_Fluid/Hexo_9_Github/)
- [10 在另一台电脑恢复站点](/posts/Software_Tools/Hexo_Fluid/Hexo_10_Multi/)

## 1. 检查环境

安装 [Node.js](https://nodejs.org/) 和 [Git](https://git-scm.com/)，重新打开终端。

```powershell
node -v
npm -v
git --version
npm install -g hexo-cli
hexo version
```

前三行检查 JavaScript 运行环境、包管理器和版本管理工具。`-g` 把 Hexo 命令行工具装到全局，最后一行检查命令是否可用。PowerShell 若拦截 ps1 脚本，可直接用 `npm.cmd` 和 `hexo.cmd`。

## 2. 创建项目并切换主题

在准备放置 Website 的父目录执行一次。

```powershell
hexo init Website
cd Website
npm install
npm install hexo-theme-fluid
```

`init` 下载站点骨架，`cd` 进入站点根目录。`npm install` 按依赖清单安装包，若初始化已自动安装，这一步会检查并补齐。最后一行把 Fluid 装在本项目。

在根目录 `_config.yml` 中修改已有字段，避免重复写同名键。

```yaml
language: zh-CN
theme: fluid
```

在同一级新建 `_config.fluid.yml`，写入要覆盖的主题设置。

```yaml
navbar:
  blog_title: 远大前程
```

## 3. 写文章，启动预览

```powershell
hexo new post hello_1_test
hexo clean
hexo g
hexo s
```

第一行按模板创建 `source/_posts/hello_1_test.md`。`clean` 清理旧缓存与输出，`g` 是 generate，生成静态页面。`s` 是 server，启动本地服务，浏览器打开 [本地首页](http://localhost:4000/)。平时改文章直接保存并刷新即可，修改站点配置后按 Ctrl+C 停止，再启动。日常预览只执行 `hexo s` 也可以。

## 4. 一级目录和文件

| 路径 | 用途 |
| --- | --- |
| source/ | 文章放在 _posts/，页面和图片也放在这里 |
| scaffolds/ | new 命令创建文章、页面和草稿时使用的模板 |
| themes/ | 手动安装的主题目录，npm 安装的 Fluid 在 node_modules 内 |
| scripts/ | 本站的分类路径、数学渲染和静态文件脚本 |
| node_modules/ | npm 安装的本地依赖，可按锁文件恢复 |
| public/ | 生成的 HTML、CSS、图片等，重新生成时可能被覆盖 |
| .deploy_git/ | Git 部署插件创建的本地发布目录 |
| .git/ | 在源码目录初始化 Git 后生成，保存源码历史 |
| _config.yml | 站点地址、语言、主题、文章路径、部署目标 |
| _config.fluid.yml | Fluid 导航、头图高度和自定义样式 |
| package.json | 项目依赖范围与 npm 脚本 |
| package-lock.json | 安装时解析出的确切依赖版本，随源码提交 |
| db.json | Hexo 的本地缓存，clean 后重建 |
| .gitignore | 告诉 Git 哪些未跟踪文件应忽略 |

参考 [Hexo 目录说明](https://hexo.io/docs/setup) 和 [Fluid 快速开始](https://hexo.fluid-dev.com/docs/start/)。

## 5. Windows 下看不到首页时如何排查

这次第一次查看构建日志时，只截取了开头几行，随后找不到 `public/index.html`。主题启动信息不能证明生成完成。PowerShell 中直接把构建命令接到 `Select-Object -First` 还可能提前关闭管道。先完整运行，再从日志取需要的几行。

```powershell
npm.cmd run build 2>&1 | Tee-Object -FilePath build.log
$LASTEXITCODE
Get-Content build.log -Tail 8
Test-Path public/index.html
```

`2>&1` 合并错误和正常输出。`Tee-Object` 一边显示一边保存日志。检查上一条外部命令的退出码是否为 0、日志末尾是否有生成结果、最后一行是否为 True。首次构建后再打开本地服务，避免直接双击 HTML 时站点根路径失效。

本机还遇到过 `python.exe` 无法启动和配置文件写入失败。先执行 `Get-Location` 核对当前目录，再用 `Get-Content _config.yml -Encoding UTF8` 检查实际保存的内容。本站用 Node.js 读写 UTF-8 文件，无须额外安装 Python。中文页面出现乱码时，先确认源文件保存为 UTF-8，再清缓存重新生成。

## 检查首页分页

$$
N_{\rm pages}=\left\lceil\frac{N_{\rm posts}}{10}\right\rceil\tag{1}\label{eq:hexo-1-install}
$$

由式 $\eqref{eq:hexo-1-install}$ 可知，若首页每页显示 10 篇，发布第 11 篇时应出现第 2 页。修改根配置中的 `per_page` 可调整分页大小。

---

[系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [02 离线安装缺包与依赖恢复](/posts/Software_Tools/Hexo_Fluid/Hexo_2_Npm/)
