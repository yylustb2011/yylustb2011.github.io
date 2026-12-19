---
title: 数字电路 · 用半加器理解进位
date: 2026-12-19 10:20:00
categories: [硬件基础, 数字电路]
permalink: posts/Hardware_Fundamentals/Digital_Circuits/Digital_1_Adder/
math: true
---

两个二进制位 $A,B$ 相加。仅有一个输入为 1 时和位为 1，两个输入都为 1 时进位为 1。

<!-- more -->

## 用半加器理解进位

$$
S=A\oplus B,\quad C=A\land B,\quad A+B=2C+S\tag{1}\label{eq:digital-1-adder}
$$

由式 $\eqref{eq:digital-1-adder}$ 可知，输入为 1 和 1 时，和位为 0、进位为 1，结果写成二进制 10。半加器没有低位进位输入，多位加法还需要全加器。
