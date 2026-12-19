---
title: 电路理论 · 带负载的分压器
date: 2026-12-19 10:16:00
categories: [电力系统, 电路理论]
permalink: posts/Power_Systems/Circuit_Theory/Circuit_1_Divider/
math: true
---

两个 1 kΩ 电阻串联接在 12 V 电源上，空载中点电压为 6 V。若在下臂并联一个 1 kΩ 负载，先计算并联等效电阻。

<!-- more -->

## 带负载的分压器

$$
R_b=\frac{R_2R_L}{R_2+R_L},\qquad U_o=U_s\frac{R_b}{R_1+R_b}\tag{1}\label{eq:circuit-1-divider}
$$

由式 $\eqref{eq:circuit-1-divider}$ 可知，下臂变为 500 Ω，输出降到 4 V。用 4 V 除以 500 Ω 得到 8 mA，和上臂电流一致。
