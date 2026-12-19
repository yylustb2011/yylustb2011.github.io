---
title: Git · 另一台电脑已有项目，继续同步
date: 2026-12-19 10:30:00
index_img: /img/index/git.png
categories: [常用工具, Git]
permalink: posts/Software_Tools/Git/Git_3/
math: true
---

先确认文件夹里有没有 Git 历史。两台电脑存在同名文件夹，并不能说明它们跟踪同一个仓库。

<!-- more -->

## 1. 已经克隆过

```bash
git status -sb
git remote -v
git branch -vv
git fetch origin
git status -sb
```

`status -sb` 用简短格式显示分支和文件改动。核对地址与上游后，`fetch` 更新本地保存的远端分支信息，工作文件保持原状。再次查看状态，判断本地是否落后。

- 工作区干净且仅落后时，执行 `git pull --ff-only`。`pull` 先获取远端提交，再整合到当前分支。`--ff-only` 只允许沿同一条历史向前移动。
- 有未提交修改时，先提交需要保留的文件。仅领先时，执行 `git push`。
- 两边都有新提交时，先用 `git log --oneline --graph --all` 查看历史。确认需要合并后执行 `git merge origin/main`。有冲突就编辑冲突文件，删除冲突标记，用 `git add 文件名` 标记已解决，再 `git commit` 并 `git push`。要放弃正在进行的冲突合并，可执行 `git merge --abort`。
- 本地 main 缺上游但远端 main 已存在时，确认历史一致后执行 `git branch --set-upstream-to=origin/main main`。以后拉取、推送都可以省略分支名。

## 2. 只有普通文件夹

保留原目录，在旁边执行 `git clone https://github.com/USER/Notes.git Notes-sync`。最后一个参数指定新目录名。对比两个目录，仅复制需要保留的修改，跳过 `.git` 和生成物。在 Notes-sync 中用 `git diff` 看已跟踪文件的变化，用 `git status` 检查新增文件，再暂存、提交、推送。

## 如何判断分支已经分叉

$$
D=N_{\rm ahead}+N_{\rm behind}=2+1=3\tag{1}\label{eq:git-3}
$$

由式 $\eqref{eq:git-3}$ 可知，本地独有 2 个提交、远端独有 1 个提交时，共有 3 个只在一侧出现的提交。此时需要合并历史，不能快进。
