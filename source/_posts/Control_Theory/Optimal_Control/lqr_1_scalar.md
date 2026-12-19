---
title: 最优控制 · 一步线性二次调节
date: 2026-12-19 10:11:00
categories: [控制理论, 最优控制]
permalink: posts/Control_Theory/Optimal_Control/Lqr_1_Scalar/
math: true
---

系统满足 $x_1=x_0+u$。希望终点靠近零，同时限制控制量，取代价 $J=(x_0+u)^2+ru^2$，其中 $r>0$。

<!-- more -->

## 一步线性二次调节

$$
\frac{dJ}{du}=2x_0+2(1+r)u=0,\quad u^*=-\frac{x_0}{1+r}\tag{1}\label{eq:lqr-1-scalar}
$$

由式 $\eqref{eq:lqr-1-scalar}$ 可知，当 $x_0=6$、$r=2$ 时，控制量为 −2，终点为 4。提高输入权重会减小动作幅度。若再限制输入范围，可参考 [MPC](/posts/Control_Theory/MPC/Mpc_1_Horizon/)。
