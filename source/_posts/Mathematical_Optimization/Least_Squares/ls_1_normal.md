---
title: 最小二乘 · 从残差得到正规方程
date: 2026-12-19 10:04:00
categories: [数学优化, 最小二乘]
permalink: posts/Mathematical_Optimization/Least_Squares/Ls_1_Normal/
math: true
---

用常数 $x$ 拟合三次读数 2、3、7。令 $A$ 为三行一列的全 1 矩阵，$b$ 为读数组成的列向量。对平方误差求导并令其为零。

<!-- more -->

## 从残差得到正规方程

$$
\nabla_x\frac12\lVert Ax-b\rVert^2=A^T(Ax-b)=0\tag{1}\label{eq:ls-1-normal}
$$

由式 $\eqref{eq:ls-1-normal}$ 可知，$3x=12$，所以 $x=4$。三个残差分别为 2、1、−3，和为零。这个条件正是[正交投影](/posts/Mathematical_Foundations/Linear_Algebra/Linear_1_Projection/)的条件。
