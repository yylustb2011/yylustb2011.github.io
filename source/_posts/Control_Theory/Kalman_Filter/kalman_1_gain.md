---
title: Kalman滤波 · 如何分配预测与测量的权重
date: 2026-12-19 10:13:00
categories: [控制理论, Kalman滤波]
permalink: posts/Control_Theory/Kalman_Filter/Kalman_1_Gain/
math: true
---

对同一个标量，预测为 10，测量为 13。假设误差独立、无偏，方差分别为 $P=4$ 和 $R=2$。最小化融合方差 $(1-K)^2P+K^2R$。

<!-- more -->

## 如何分配预测与测量的权重

$$
K=\frac{P}{P+R},\qquad \hat x=10+K(13-10)\tag{1}\label{eq:kalman-1-gain}
$$

由式 $\eqref{eq:kalman-1-gain}$ 可知，增益为三分之二，更新结果为 12。若测量方差增大到 8，增益降至三分之一，更新结果变成 11。
