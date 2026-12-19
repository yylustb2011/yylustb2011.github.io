---
title: 随机优化 · 一次只用一个样本
date: 2026-12-19 10:07:00
categories: [数学优化, 随机优化]
permalink: posts/Mathematical_Optimization/Stochastic_Optimization/Sgd_1_Sample/
math: true
---

两条样本分别为 2 和 6，每条损失为 $(x-y)^2/2$。每步等概率选一条，用该条的梯度更新参数。

<!-- more -->

## 一次只用一个样本

$$
\mathbb E[x-y]=\tfrac12(x-2)+\tfrac12(x-6)=x-4\tag{1}\label{eq:sgd-1-sample}
$$

由式 $\eqref{eq:sgd-1-sample}$ 可知，单次梯度的均值等于平均损失的梯度。在最优点 4，抽到的梯度仍是 2 或 −2。固定步长会让参数继续波动。
