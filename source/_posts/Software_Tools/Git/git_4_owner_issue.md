---
title: Git · 04 仓库所有者不一致，如何设置 safe.directory
date: 2026-12-19 11:04:00
index_img: /img/index/git.png
categories: [常用工具, Git]
tags: [Git, Windows, Hexo]
permalink: posts/Software_Tools/Git/Git_4_Owner_Issue/
math: true
---

用 Codex 搭好 Hexo 网站后，准备把源码推送到 GitHub。进入 Website 目录，执行 `git add .` 就出现了 `detected dubious ownership`。这一步只在本地暂存文件，还没有连接 GitHub。先看报错中列出的两个 Windows 账户。

<!-- more -->

## 1. 为什么自己的项目也会报错

下面摘录 Git Bash 截图中的关键几行。为便于说明，仓库路径简写为 `D:/Projects/Website`，省略了计算机名和账户的完整安全标识符（SID）。

```text
$ git add .
fatal: detected dubious ownership in repository at 'D:/Projects/Website'
'D:/Projects/Website' is owned by:
    CodexSandboxOffline
but the current user is:
    DrY
```

- `is owned by` 表示 Git 检测到的仓库所有者。本例中是 Codex 使用的沙箱账户 `CodexSandboxOffline`。
- `current user` 表示当前运行 Git 的 Windows 账户。本例中是 `DrY`。

两个账户可以访问同一个目录，但 Windows 记录的所有者只有一个。Git 默认会拒绝读取其他用户拥有的仓库配置，防止不受信任的配置或钩子脚本影响当前用户。

这里检查的是本机账户。修改 `git config user.name` 只会改变提交时记录的作者姓名，重新登录 GitHub 也无法解决这条报错。

## 2. 确认路径后，信任这个仓库

先核对报错里的路径，确认这就是自己让 Codex 创建的项目，且信任能修改该仓库的账户。若目录来源不明，先查清所有者和写入权限。

在出现报错的同一个 Git Bash 窗口中执行以下命令，把双引号内的内容换成报错给出的完整仓库路径。

```bash
git config --global --add safe.directory "仓库路径"
```

例如，假设报错中的仓库根目录为 `D:/Projects/Website`，实际只需执行下面这一条。

```bash
git config --global --add safe.directory "D:/Projects/Website"
```

| 参数 | 作用 |
| --- | --- |
| `git config` | 读取或修改 Git 配置 |
| `--global` | 写入当前用户的全局配置，之后打开新终端仍然有效 |
| `--add` | 追加一项，保留已经信任的其他路径 |
| `safe.directory` | 指定允许当前用户使用的、由其他账户拥有的仓库 |
| `"D:/Projects/Website"` | 本地仓库根目录。双引号可以处理路径中的空格 |

为什么要加 `--global`？Git 只接受来自受保护配置的信任声明。若仓库能在自己的 `.git/config` 里声明自己可信，这项检查就失去了作用。

**`--global` 指配置保存的范围，具体信任哪个仓库由最后的路径决定。** 这条命令不会改变 Windows 文件所有者，也不会给账户增加读写权限。通常同一路径只需添加一次。不要把路径写成 `*`，这会对所有仓库关闭所有者检查。

## 3. 查看已经信任的仓库

```bash
git config --global --get-all safe.directory
```

`--get-all` 会列出当前用户全局配置中 `safe.directory` 的所有值，每行一项。例如先后添加了两个仓库，可能看到以下结果。

```text
D:/Projects/Website
D:/Projects/Notes
```

找到 Website 对应的完整路径即可，无须重复添加。若没有输出，通常表示当前用户的全局配置里没有这项记录。自己拥有的仓库一般不需要登记，因此这里不会列出电脑上所有能正常使用的仓库。

如果还想知道某条设置来自哪个文件，可以在仓库外执行以下命令。

```bash
git config --show-origin --show-scope --get-all safe.directory
```

去掉 `--global` 后，查询范围还包括系统级等配置。`--show-origin` 显示配置来源，`--show-scope` 显示配置级别。

## 4. 回到 Website 验证

```bash
git status
git add .
git status --short
```

第一行只查看状态。能正常显示分支和文件列表，就说明已通过本次所有者检查。确认 `.gitignore` 已排除 `node_modules/`、`public/` 和 `.deploy_git/` 后，再执行第二行暂存改动。第三行用简洁格式核对文件，确认无误后按[首次推送教程](/posts/Software_Tools/Git/Git_1/)继续提交和推送。

如果仍然报错，逐字比较新报错中的路径与查询结果。例如 `Website` 是源码仓库，`Website/.deploy_git` 可能是 Hexo 部署插件创建的另一个仓库。为父目录添加的精确路径不会自动覆盖独立的子仓库。

对于本例中只登记完整路径的配置，设 $S$ 为已登记路径集合，$p$ 为报错中的仓库根目录。添加一条信任记录后，有

$$
S_{\rm new}=S_{\rm old}\cup\{p\}\tag{1}\label{eq:git-safe-directory}
$$

由式 $\eqref{eq:git-safe-directory}$ 可知，重复添加同一路径不会扩大信任范围，但 `--add` 仍可能在配置文件里留下重复行。

## 5. 如何取消对某个仓库的信任

如果项目已经迁走，或不再信任原目录，可删除对应记录。下面的路径要与第 3 节实际查到的值完全一致。

```bash
git config --global --fixed-value --unset-all safe.directory "D:/Projects/Website"
git config --global --get-all safe.directory
```

`--fixed-value` 按原文匹配路径，`--unset-all` 删除所有匹配项，包括同一路径的重复记录。第二行重新查看列表，确认其他仓库仍然保留。这个操作只修改 Git 配置，不删除项目文件。

参考 [Git 官方文档中的 safe.directory 说明](https://git-scm.com/docs/git-config#Documentation/git-config.txt-safedirectory)。
