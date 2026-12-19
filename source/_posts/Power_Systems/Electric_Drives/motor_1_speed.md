---
title: 电机拖动 · 从转速换算转矩
date: 2026-12-19 10:19:00
categories: [电力系统, 电机拖动]
permalink: posts/Power_Systems/Electric_Drives/Motor_1_Speed/
math: true
---

轴每转一圈转过 $2\pi$ 弧度。转速 $n$ 用每分钟转数表示，换成每秒角速度后才能与转矩相乘。

<!-- more -->

## 从转速换算转矩

$$
\omega=\frac{2\pi n}{60},\qquad T=\frac{P}{\omega}\tag{1}\label{eq:motor-1-speed}
$$

由式 $\eqref{eq:motor-1-speed}$ 可知，转速为 1500 r/min、轴功率为 3 kW 时，转矩约为 19.1 N·m。保持功率不变，转速减半，转矩加倍。
