---
title: MPC · 滚动优化只执行第一步
date: 2026-12-19 10:15:00
categories: [控制理论, MPC]
permalink: posts/Control_Theory/MPC/Mpc_1_Horizon/
math: true
---

设 $x_{k+1}=x_k+u_k$，每步输入幅值不超过 1。预测两步，只最小化终点平方误差。

<!-- more -->

## 滚动优化只执行第一步

$$
x_{k+2}=x_k+u_k+u_{k+1},\qquad -1\le u_i\le1\tag{1}\label{eq:mpc-1-horizon}
$$

由式 $\eqref{eq:mpc-1-horizon}$ 可知，从 2 出发计划连续两次输入 −1。只执行第一次。若下一次实测为 0.6，就以 0.6 重算，两次各 −0.3 已能到零。只惩罚终点时最优计划可以不唯一。
