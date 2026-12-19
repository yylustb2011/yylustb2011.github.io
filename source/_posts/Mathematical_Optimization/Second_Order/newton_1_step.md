---
title: 二阶方法 · 牛顿法为什么能一步解二次函数
date: 2026-12-19 10:06:00
categories: [数学优化, 二阶方法]
permalink: posts/Mathematical_Optimization/Second_Order/Newton_1_Step/
math: true
---

在当前点用二阶泰勒展开近似目标函数。令近似函数对步长的导数为零，当二阶导数为正时得到最小点。

<!-- more -->

## 牛顿法为什么能一步解二次函数

$$
x_{k+1}=x_k-\frac{f'(x_k)}{f''(x_k)}\tag{1}\label{eq:newton-1-step}
$$

由式 $\eqref{eq:newton-1-step}$ 可知，对 $f(x)=2(x-3)^2$，从 8 出发得到 $8-20/4=3$。二次函数的展开没有余项，所以一步就够。一般函数还要检查曲率和步长。
