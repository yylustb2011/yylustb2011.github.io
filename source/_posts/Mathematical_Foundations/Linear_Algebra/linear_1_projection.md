---
title: 线性代数 · 向量投影
date: 2026-12-19 10:02:00
categories: [数学基础, 线性代数]
permalink: posts/Mathematical_Foundations/Linear_Algebra/Linear_1_Projection/
math: true
---

给定 $a=(1,2)^T$ 和 $b=(3,1)^T$，求直线 $xa$ 上离 $b$ 最近的点。最短连线与 $a$ 正交，所以 $a^T(b-xa)=0$。

<!-- more -->

## 向量投影

$$
x=\frac{a^Tb}{a^Ta}=\frac{3+2}{1+4}=1\tag{1}\label{eq:linear-1-projection}
$$

由式 $\eqref{eq:linear-1-projection}$ 可知，投影为 $(1,2)^T$。残差 $(2,-1)^T$ 与 $a$ 的内积为零。把一个方向换成多个列向量，就得到[最小二乘问题](/posts/Mathematical_Optimization/Least_Squares/Ls_1_Normal/)。
