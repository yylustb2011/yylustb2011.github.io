---
title: LaTeX · 公式编号与引用
date: 2026-12-19 10:22:00
index_img: /img/index/latex.png
categories: [常用工具, LaTeX]
permalink: posts/Software_Tools/LaTeX/Latex_1_Reference/
math: true
---

在 LaTeX 文档中用 equation 环境自动编号。导言区加载 amsmath，正文通过标签引用公式。

<!-- more -->


```latex
\documentclass{article}
\usepackage{amsmath}
\begin{document}
\begin{equation}
  E=mc^2 \label{eq:energy}
\end{equation}
See Eq.~\eqref{eq:energy}.
\end{document}
```

保存为 `energy.tex`，执行两次 `xelatex energy.tex`。第一次把编号写入 `energy.aux`，第二次读取编号并写入 `energy.pdf`。同一文档中每个标签只能定义一次。

## 计算结果

$$
E=mc^2\tag{1}\label{eq:latex-1-reference}
$$

由式 $\eqref{eq:latex-1-reference}$ 可知，质量加倍时，静止能量加倍。网页示例使用手动编号。写论文时，下面的标签会随公式位置自动更新。
