---
title: Hexo · 07 数学公式、对齐与引用
date: 2026-12-19 10:44:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, MathJax]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_7_Math/
math: true
---

本站在生成 HTML 时调用 MathJax，把公式转成 SVG。浏览器打开页面时即可显示，VS Code 内部的预览需要[另行设置](/posts/Software_Tools/VS_Code/VS_Code_MathJax/)。

<!-- more -->

## 1. 准备渲染环境

在新建的 Hexo 7 项目中执行 `npm install mathjax-full@3 hexo-renderer-marked@6`，安装数学排版库和 Markdown 渲染器。本站已在依赖清单里列出这两项。

打开本站 `scripts/math.js`，有三处设置。

- `marked:extensions` 先识别美元符号包住的公式，防止 Markdown 吞掉反斜杠和下划线。
- `after_post_render` 检查文章的 `math: true`。每篇创建独立的公式文档，加载 AMS 命令，用 SVG 输出。
- `math-style` 生成 `css/math.css`，控制公式排版。

从空站复现时需把该脚本放入根目录 scripts/。在 `_config.fluid.yml` 合并以下设置，关闭浏览器端重复渲染。本站另一份 notes.css 负责菜单和长公式滚动。

```yaml
post:
  math:
    enable: false
custom_css:
  - /css/math.css
  - /css/notes.css
```

## 2. 在 Markdown 中输入公式

文章头部写 `math: true`，正文直接输入下面的内容，去掉示例外层的代码围栏。

```text
$$
\begin{aligned}
a^Tb&=1\times3+2\times4\\
    &=11
\end{aligned}
\tag{1}\label{eq:hexo-7-math}
$$

由式 $\eqref{eq:hexo-7-math}$ 可知，内积为 11。
```

`&` 标记对齐位置，`\\` 换行，`\tag` 手动指定编号，`\label` 设定唯一标签，`\eqref` 按标签引用。如需按出现顺序自动编号，可将 `scripts/math.js` 中的 `tags: 'ams'` 改成 `tags: 'all'`，在需要自动编号的公式中去掉 `\tag{1}`，保留标签。

修改脚本后重启服务，执行 `hexo clean` 和 `hexo g` 清缓存并生成。

## 3. 常见显示问题怎么定位

| 现象 | 检查与处理 |
| --- | --- |
| 网站显示原始美元符号 | 检查文章头部的 `math: true` 和脚本目录，实际公式放在代码围栏外 |
| 换行或下标丢失 | 检查 `marked:extensions` 是否在 Markdown 解析前保护了公式，保留行末双反斜杠 |
| 引用显示问号 | 比对 label 与 eqref 的标签，排查同一篇中的重复标签。每篇文章独立编号，跨文章请链接到目标页面 |
| 编辑器报错而网页正常 | 编辑器的预览引擎与站点分开设置，按文首链接切换到 MathJax 预览 |

## 对照渲染结果

$$
\begin{aligned}a^Tb&=1\times3+2\times4\\&=11\end{aligned}\tag{1}\label{eq:hexo-7-math}
$$

由式 $\eqref{eq:hexo-7-math}$ 可知，内积为 11。点击正文编号应回到上方公式。把源码中的编号改为 2 再生成，引用会一起变成 2。

---

上一节 [06 两行主类与单列子菜单](/posts/Software_Tools/Hexo_Fluid/Hexo_6_Navigation/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [08 本地菜单依赖、文章配图与友链图片 404](/posts/Software_Tools/Hexo_Fluid/Hexo_8_Assets/)
