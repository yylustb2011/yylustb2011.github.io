---
title: 自适应控制 · 根据预测误差调整参数
date: 2026-12-19 10:12:00
categories: [控制理论, 自适应控制]
permalink: posts/Control_Theory/Adaptive_Control/Adaptive_1_Update/
math: true
---

未知对象满足 $y=\theta u$。用 $\hat\theta u$ 预测输出，误差定义为实测减预测。对半平方误差做一次梯度下降。

<!-- more -->

## 根据预测误差调整参数

$$
\hat\theta_{k+1}=\hat\theta_k+\gamma u_k(y_k-\hat\theta_k u_k)\tag{1}\label{eq:adaptive-1-update}
$$

由式 $\eqref{eq:adaptive-1-update}$ 可知，取初值 1、输入 2、输出 6、学习率 0.1，更新后估计为 1.8。若输入一直为零，参数不会更新。这说明在线辨识需要激励。
