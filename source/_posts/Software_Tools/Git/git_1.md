---
title: Git · 本地已有文件，首次推送到 GitHub
date: 2026-12-19 10:28:00
index_img: /img/index/git.png
categories: [常用工具, Git]
permalink: posts/Software_Tools/Git/Git_1/
math: true
---

以已有的 Notes 文件夹为例。先在 GitHub 选 New repository，填入 Notes。保留空仓库，暂不添加 README、许可证和 .gitignore。

<!-- more -->

## 1. 在本地建立版本记录

在 Notes 内打开终端。先用 `git status` 检查当前目录是否已属于仓库。以下命令假设它还没有初始化。

```bash
git init -b main
git status
git add .
git diff --cached --stat
git commit -m "Initial notes"
```

- `init` 建立隐藏目录 `.git`，保存本地版本记录。`-b main` 指定初始分支名。
- `status` 查看改动。先写好 `.gitignore`，排除依赖、生成物和私密配置。
- `add .` 把当前目录下未被忽略的新文件和已有文件的改动放入暂存区。`diff --cached --stat` 汇总本次将提交的文件。
- `commit` 把暂存内容保存为本地提交，`-m` 后面是说明。若提示身份未设置，用 `git config user.name "你的名字"` 和 `git config user.email "你的邮箱"` 设置本仓库的提交身份。

## 2. 关联远程仓库

把 USER 换成 GitHub 用户名，按提示完成登录。

```bash
git remote add origin https://github.com/USER/Notes.git
git remote -v
git push -u origin main
```

`origin` 是仓库地址的本地简称。`remote -v` 显示拉取和推送地址。`push` 将本地提交发送到远程并更新对应分支，未提交的编辑不会上传。

`-u` 是 `--set-upstream`。这里把本地 main 的上游记为 origin/main。首次推送新分支且希望以后直接执行 `git push`、`git pull` 时加上它。已有关联或每次明确指定 `git push origin main` 时可以省略。用 `git branch -vv` 查看方括号中的上游。

若远端已有独立提交，先用[克隆方法](/posts/Software_Tools/Git/Git_2/)另建目录，再合入本地文件，避免覆盖远端历史。

参考 [git push 手册](https://git-scm.com/docs/git-push)。

## 检查首次推送

$$
N_{\rm ahead}=3-0=3\tag{1}\label{eq:git-1}
$$

由式 $\eqref{eq:git-1}$ 可知，若首次推送前本地有 3 个提交，空仓库没有提交，则 3 个提交都需要上传。推送后运行 `git status -sb`，正常应显示 `main...origin/main` 且没有 ahead 标记。
