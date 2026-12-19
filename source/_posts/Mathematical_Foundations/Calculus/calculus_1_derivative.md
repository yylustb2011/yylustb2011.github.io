---
title: 微积分 · 用导数估算增量
date: 2026-12-19 10:01:00
categories: [数学基础, 微积分]
permalink: posts/Mathematical_Foundations/Calculus/Calculus_1_Derivative/
math: true
---

正方形边长从 3 增加到 3.01，面积增加多少？设面积为 $f(x)=x^2$，先把增量展开。

<!-- more -->

## 用导数估算增量

$$
f(x+h)-f(x)=2xh+h^2\tag{1}\label{eq:calculus-1-derivative}
$$

由式 $\eqref{eq:calculus-1-derivative}$ 可知，增量除以 $h$ 再令 $h$ 趋于零，就得到导数 $2x$。在 $x=3$ 处，线性估计为 $6\times0.01=0.06$，漏掉的二次项只有 $0.0001$。
