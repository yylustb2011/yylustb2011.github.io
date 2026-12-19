---
title: Hexo · 02 离线安装缺包与依赖恢复
date: 2026-12-19 10:49:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, npm]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_2_Npm/
math: true
---

执行 `npm ci --offline` 时，安装停在 `ENOTCACHED`。本次缺少的包是 `xml-name-validator-4.0.0.tgz`。先区分下载失败和版本冲突，再决定怎么恢复。

<!-- more -->

## 1. 为什么有锁文件还缺包

`package.json` 列出项目直接依赖。`package-lock.json` 记录完整依赖树、版本、下载地址和校验值。即使版本已经锁定，本机仍需要对应的包文件。

```powershell
npm config get registry
npm config get cache
Select-String -Path package-lock.json -Pattern 'xml-name-validator-4.0.0.tgz'
npm cache ls xml-name-validator
```

前两行查看当前下载源和缓存目录。第三行查看锁文件里实际记录的地址。本次地址来自 `registry.npmmirror.com`。最后一行列出缓存条目，核对版本和地址。看到其他版本的同名包也不能保证离线安装成功。

## 2. 有网络时如何恢复

在有配套锁文件的项目根目录执行以下命令。

```powershell
npm ci --prefer-offline
npm ls --depth=0
npm run build
```

- `ci` 会先移除现有 node_modules，再按锁文件安装。若它是仅存的可用副本，先在另一份源码目录中试装。
- `--prefer-offline` 优先使用缓存，缺包时允许下载。`--offline` 完全禁止下载。普通 `npm ci` 也可以联网补齐。
- `ls --depth=0` 检查直接依赖是否缺失或版本不符。`run build` 调用 package.json 中的构建脚本，验证实际需要的模块能否加载。

若刚初始化、尚无锁文件，用 `npm install` 建立依赖和锁文件。不要为了修复缓存缺失而删除锁文件。

## 3. 本次离线恢复过程

旧站和新站位于同一台电脑，使用相同的依赖清单和锁文件。先确认两个项目的两个文件分别一致。以下命令在 Website 中执行。

```powershell
Get-FileHash .\package.json, ..\Website_demo\package.json
Get-FileHash .\package-lock.json, ..\Website_demo\package-lock.json
robocopy ..\Website_demo\node_modules .\node_modules /E /R:1 /W:1
npm ls --depth=0
npm run build
```

`Get-FileHash` 输出文件摘要，每组各自比对。`robocopy` 前面是来源，后面是目标。`/E` 包含子目录，`/R:1` 失败后重试一次，`/W:1` 等待一秒。本次只从旧站读取依赖，复制完成后新站独立运行。检查复制汇总中的 FAILED 列，应为 0。

这一步适用于本次同机、同版本的临时恢复。换电脑或 Node.js 版本发生变化时，原生模块可能不兼容，应从锁文件重新安装。

## 4. 怎样判断能否完全离线安装

设 $P$ 为锁文件中当前平台要安装的包集合，$C$ 为本机缓存里可用的对应包集合。

$$
N_{\rm missing}=\lvert P\setminus C\rvert\tag{1}\label{eq:cache}
$$

由式 $\eqref{eq:cache}$ 可知，只要差集里还有一个包，就无法仅凭缓存完成安装。复制后构建成功也不能说明 npm 缓存已经补齐。

---

上一节 [01 安装 Hexo 和 Fluid](/posts/Software_Tools/Hexo_Fluid/Hexo_1_Install/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [03 固定文章网址](/posts/Software_Tools/Hexo_Fluid/Hexo_3_Permalink/)
