---
title: 鲁棒控制 · 参数不确定时的稳定性
date: 2026-12-19 10:14:00
categories: [控制理论, 鲁棒控制]
permalink: posts/Control_Theory/Robust_Control/Robust_1_Interval/
math: true
---

离散对象 $x_{k+1}=ax_k+u_k$ 的参数介于 0.8 和 1.4 之间。施加反馈 $u_k=-Kx_k$，要求所有可能的闭环系数都落在单位圆内。

<!-- more -->

## 参数不确定时的稳定性

$$
\max\{\lvert0.8-K\rvert,\lvert1.4-K\rvert\}<1\tag{1}\label{eq:robust-1-interval}
$$

由式 $\eqref{eq:robust-1-interval}$ 可知，增益范围为 $0.4<K<1.8$。取区间中点 1.1 时，最坏情况下状态幅值每步至多保留 30%。
