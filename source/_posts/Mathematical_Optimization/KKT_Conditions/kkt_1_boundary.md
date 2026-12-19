---
title: KKT条件 · 边界上的最优点
date: 2026-12-19 10:08:00
categories: [数学优化, KKT条件]
permalink: posts/Mathematical_Optimization/KKT_Conditions/Kkt_1_Boundary/
math: true
---

求 $(x-2)^2$ 在 $x\le1$ 下的最小值。写出 $L=(x-2)^2+\lambda(x-1)$。驻点、互补松弛与可行性条件为

<!-- more -->

## 边界上的最优点

$$
2(x-2)+\lambda=0,\quad\lambda(x-1)=0,\quad x\le1,\quad\lambda\ge0\tag{1}\label{eq:kkt-1-boundary}
$$

由式 $\eqref{eq:kkt-1-boundary}$ 可知，若乘子为零，则 $x=2$ 不可行。因此 $x=1$，代回得乘子为 2。目标凸、约束仿射，这组条件足以确定全局最优点。
