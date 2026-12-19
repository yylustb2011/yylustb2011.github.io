---
title: 对偶理论 · 对偶函数给出下界
date: 2026-12-19 10:09:00
categories: [数学优化, 对偶理论]
permalink: posts/Mathematical_Optimization/Duality_Theory/Dual_1_Bound/
math: true
---

沿用 [KKT 例题](/posts/Mathematical_Optimization/KKT_Conditions/Kkt_1_Boundary/)。对任意非负乘子，可行点处的拉格朗日函数不超过原目标。再对所有实数取下确界。

<!-- more -->

## 对偶函数给出下界

$$
g(\lambda)=\inf_x[(x-2)^2+\lambda(x-1)]=\lambda-\frac{\lambda^2}{4}\tag{1}\label{eq:dual-1-bound}
$$

由式 $\eqref{eq:dual-1-bound}$ 可知，取 $\lambda=2$ 得到最大的下界 1。原问题的可行点 $x=1$ 恰好取得 1，因而对偶间隙为零。
