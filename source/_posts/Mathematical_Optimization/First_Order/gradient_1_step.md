---
title: 一阶方法 · 梯度下降的步长
date: 2026-12-19 10:05:00
categories: [数学优化, 一阶方法]
permalink: posts/Mathematical_Optimization/First_Order/Gradient_1_Step/
math: true
---

设 $f(x)=2x^2$，最小值在原点。每次沿负梯度走一步，步长记为 $\alpha$。

<!-- more -->

## 梯度下降的步长

$$
x_{k+1}=x_k-\alpha f'(x_k)=(1-4\alpha)x_k\tag{1}\label{eq:gradient-1-step}
$$

由式 $\eqref{eq:gradient-1-step}$ 可知，非零初值收敛到原点要求倍数的绝对值小于 1，即 $0<\alpha<0.5$。取 0.25 一步到达，取 0.5 则在正负初值间来回跳动。
