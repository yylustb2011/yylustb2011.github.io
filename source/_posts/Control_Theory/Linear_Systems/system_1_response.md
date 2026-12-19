---
title: 线性系统 · 一阶系统的阶跃响应
date: 2026-12-19 10:10:00
categories: [控制理论, 线性系统]
permalink: posts/Control_Theory/Linear_Systems/System_1_Response/
math: true
---

令 $\dot x=-2x+u$，初值为零，输入从零跳到常数 4。稳态令导数为零，得到 $x_s=2$。将状态减去稳态值即可分离变量。

<!-- more -->

## 一阶系统的阶跃响应

$$
x(t)-2=(x(0)-2)e^{-2t}\tag{1}\label{eq:system-1-response}
$$

由式 $\eqref{eq:system-1-response}$ 可知，经过 0.5 秒，状态达到稳态值的约 63.2%。这里 0.5 秒就是时间常数，初值只改变指数项的系数。
