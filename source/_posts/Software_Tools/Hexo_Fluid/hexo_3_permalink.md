---
title: Hexo · 03 固定文章网址
date: 2026-12-19 10:48:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, 网址]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_3_Permalink/
math: true
---

要让一篇文章始终从 `/posts/ctrl/LQR/` 打开，可以直接指定这篇文章的 permalink。

<!-- more -->

## 1. 修改单篇文章

在 Markdown 顶部两条分隔线之间填写以下字段。

```yaml
---
title: 线性二次调节
categories: [控制理论, 最优控制]
permalink: posts/ctrl/LQR/
math: true
---
```

`title` 是读者看到的标题。`categories` 决定分类归属。`permalink` 决定生成位置，对应 `public/posts/ctrl/LQR/index.html`。访问时省略 index.html。上述短地址只作示范。

## 2. 本站采用的写法

根目录 `_config.yml` 的 `permalink: posts/:title/` 用于未另行指定地址的文章，`:title` 通常取文件名中的标题部分。本站各篇显式写入英文路径，例如[最优控制例题](/posts/Control_Theory/Optimal_Control/Lqr_1_Scalar/)使用如下设置。

```yaml
permalink: posts/Control_Theory/Optimal_Control/Lqr_1_Scalar/
```

改文件夹或标题时保留该字段，旧链接仍可使用。改地址后同步修改站内链接，执行 `hexo clean` 清除旧页面，再用 `hexo g` 生成。

## 3. 教程重新编号后，旧链接怎么办

本次把 GitHub 教程从第 2 篇排到第 9 篇，旧书签仍然指向 `Hexo_2_Github/`。处理时先更新正文、目录和 VS Code 教程里的链接，再由 `scripts/tutorial-redirects.js` 给四个旧地址各生成一个跳转页。

以 GitHub 教程为例，脚本在旧目录下生成 index.html，页面中的 `meta http-equiv="refresh"` 指向新地址，同时保留可点击的文字链接。这样旧地址仍可访问，分类和归档中只会出现新文章。新增映射时沿用脚本里“旧路径 → 新路径”的写法，不要让新地址再指回旧地址。

本站按日期倒序列出文章，因此同时调整了同一天内的发布时间，使 01 先于 02 显示。仅修改文件名不会改变这个顺序。

## 检查地址是否重复

$$
N_{\rm URL}=N_{\rm posts}\tag{1}\label{eq:hexo-3-permalink}
$$

由式 $\eqref{eq:hexo-3-permalink}$ 可知，若每篇文章各占一个独立地址，去重后的地址数就等于文章数。复制旧文作为模板时先修改 permalink，避免两个页面写入同一路径。

---

上一节 [02 离线安装缺包与依赖恢复](/posts/Software_Tools/Hexo_Fluid/Hexo_2_Npm/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [04 分类网址中的下划线为什么变成短横线](/posts/Software_Tools/Hexo_Fluid/Hexo_4_Slug/)
