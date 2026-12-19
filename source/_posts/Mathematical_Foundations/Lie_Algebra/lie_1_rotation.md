---
title: 李代数 · 平面旋转的生成元
date: 2026-12-19 10:03:00
categories: [数学基础, 李代数]
permalink: posts/Mathematical_Foundations/Lie_Algebra/Lie_1_Rotation/
math: true
---

把平面旋转矩阵 $R(\theta)$ 在零角度处求导，得到 $J$。它描述单位角度变化引起的瞬时运动。

<!-- more -->

## 平面旋转的生成元

$$
R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\quad J=R'(0)=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\tag{1}\label{eq:lie-1-rotation}
$$

由式 $\eqref{eq:lie-1-rotation}$ 可知，$J^T=-J$，且 $J(1,0)^T=(0,1)^T$，速度沿圆的切线。所有实数倍的 $J$ 构成李代数 $\mathfrak{so}(2)$。利用 $J^2=-I$ 可将指数级数还原成旋转矩阵。
