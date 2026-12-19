---
title: 模拟电路 · 反相放大器的增益
date: 2026-12-19 10:21:00
categories: [硬件基础, 模拟电路]
permalink: posts/Hardware_Fundamentals/Analog_Circuits/Analog_1_Gain/
math: true
---

理想运放工作在线性负反馈区，同相端接地。反相端电位近似为零，运放输入端不吸收电流，输入电阻的电流全部流过反馈电阻。

<!-- more -->

## 反相放大器的增益

$$
\frac{u_i}{R_i}=\frac{-u_o}{R_f},\qquad u_o=-\frac{R_f}{R_i}u_i\tag{1}\label{eq:analog-1-gain}
$$

由式 $\eqref{eq:analog-1-gain}$ 可知，输入电阻 10 kΩ、反馈电阻 47 kΩ、输入 0.2 V 时，输出为 −0.94 V。若计算值超过输出摆幅，需重新检查线性工作假设。
