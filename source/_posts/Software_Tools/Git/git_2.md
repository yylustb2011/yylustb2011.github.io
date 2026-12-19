---
title: Git · 另一台电脑没有项目，首次克隆
date: 2026-12-19 10:29:00
index_img: /img/index/git.png
categories: [常用工具, Git]
permalink: posts/Software_Tools/Git/Git_2/
math: true
---

GitHub 上已有 Notes 仓库，新电脑只有一个空的工作目录。在准备存放 Notes 的上级目录打开终端。

<!-- more -->

## 1. 下载项目

```bash
git clone https://github.com/USER/Notes.git
cd Notes
git remote -v
git branch -vv
```

- `clone` 新建 Notes 目录，下载仓库历史，把地址记为 origin，并检出远端默认分支。
- `cd Notes` 进入项目。`remote -v` 核对地址，`branch -vv` 查看当前分支及其上游。
- 默认分支是 main 时通常能看到 `[origin/main]`。克隆已建立跟踪关系，无需再执行 `git init`、`remote add` 或 `push -u`。

## 2. 在新电脑修改

保存 README.md 后执行以下命令。

```bash
git add README.md
git commit -m "Update README"
git push
```

依次把指定文件放入暂存区、记录本地版本、推送到已关联的分支。以后换回第一台电脑，按[已有项目的同步步骤](/posts/Software_Tools/Git/Git_3/)拉取。

## 检查克隆后的分支状态

$$
N_{\rm ahead}=N_{\rm behind}=0\tag{1}\label{eq:git-2}
$$

由式 $\eqref{eq:git-2}$ 可知，若克隆后两边都没有新提交，本地相对刚获取的上游既不领先也不落后。此时再 pull 不会带来新内容。
