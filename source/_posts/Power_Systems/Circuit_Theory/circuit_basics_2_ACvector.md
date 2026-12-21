---
title: 电路基础 · 02 正弦交流信号的相量表示
date: 2026-12-21 11:28:00
categories: [电力系统, 电路理论]
tags: [电路基础, 交流电路, 有效值, 相量]
permalink: posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_ACvector/
index_img: /img/index/circuit.svg
local_assets: [circuit_basics_2_ACvector.html]
math: true
---

> **引言**　沿同一方向测量两段串联元件的电压，电压表都读 220 V。把表笔移到整段电路的两端，读数一定是 440 V 吗？如果一段电压到达峰值时，另一段恰好过零，读数又是多少？

<!-- more -->

[上一篇](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_1_AC/)把电压波形换算成一个有效值，用它就能算出电阻的平均发热功率。现在要把两个电压逐时刻相加，还得知道两个峰顶错开了多久。

下面只讨论**同一频率的正弦稳态信号**，所有波形共用同一个时间原点，以余弦为参考。

## 1. 有效值相同，波形可以相差多少？

取频率 $f=50\ \mathrm{Hz}$，周期 $T=20\ \mathrm{ms}$。设两段电压分别为

$$
\begin{aligned}
u_1(t)&=220\sqrt2\cos(100\pi t),\\
u_2(t)&=220\sqrt2\cos(100\pi t-90^\circ).
\end{aligned}
\tag{1}
$$

这里 $t$ 以秒计，计算时将 $90^\circ$ 换成 $\pi/2$ 弧度。第二条波形比第一条滞后四分之一周期，即 5 ms。

| 时刻 | 第一段电压 | 第二段电压 | 两段之和 |
| --- | ---: | ---: | ---: |
| 0 ms | 311 V | 0 V | 311 V |
| 2.5 ms | 220 V | 220 V | 440 V |
| 5 ms | 0 V | 311 V | 311 V |
| 10 ms | −311 V | 0 V | −311 V |

在 2.5 ms 时，瞬时电压之和确实达到 440 V。电压表读的是整条合成波形的有效值。先把每条波形写成两个数，就能求出这个读数。

## 2. 把一条波形写成平面向量

沿用上一篇的记号，峰值为 $U_m$，有效值为 $U=U_m/\sqrt2$，初相角为 $\alpha$。展开余弦和角公式，

$$
\begin{aligned}
u(t)&=\sqrt2 U\cos(\omega t+\alpha)\\
&=\sqrt2(a\cos\omega t-b\sin\omega t),\\
a&=U\cos\alpha,\qquad b=U\sin\alpha .
\end{aligned}
\tag{2}
$$

频率一旦给定，所有波形都用得上同一对基函数 $\sqrt2\cos\omega t$ 和 $-\sqrt2\sin\omega t$。每条波形只需记录自己的两个系数 $(a,b)$。这就是这里所说的**向量化**。例如，式（1）的两条波形分别对应 $(220,0)$ 和 $(0,-220)$。

### 为什么向量的长度恰好是有效值？

把式（2）代回上一篇的均方根定义。一个周期内，余弦平方和正弦平方的平均值都是 $1/2$，交叉项 $\sin\omega t\cos\omega t$ 的平均值为零。于是

$$
\begin{aligned}
U_{\rm rms}^2&=\frac1T\int_0^T u^2(t)\,\mathrm dt\\
&=2\left(\frac{a^2}{2}+\frac{b^2}{2}\right)=a^2+b^2 .
\end{aligned}
\tag{3}
$$

所以箭头的长度 $\sqrt{a^2+b^2}$ 就是电压表读数。把箭头转过一个角度，两个坐标都会随之变化，长度保持不变。接在同一电阻 $R$ 上，平均功率也保持为 $U^2/R$。

式（2）特意把 $\sqrt2$ 放在括号外。若直接用 $\cos\omega t$ 和 $-\sin\omega t$ 作基函数，系数向量的长度就是峰值。本文和下一篇统一采用**有效值相量**。

## 3. 从向量到相量，再还原瞬时值

用复平面的实轴、虚轴表示这两个坐标。令 $j^2=-1$，利用欧拉公式就能把向量写成一个复数，称为**相量**。

$$
\overline U=a+jb=U(\cos\alpha+j\sin\alpha)
=Ue^{j\alpha}=U\angle\alpha .
\tag{4}
$$

这里上划线表示相量。直角坐标便于相加，极坐标便于读出有效值和初相角。反过来，由坐标求角度时用 $\operatorname{atan2}(b,a)$ 判断象限。零向量没有确定的相角。

怎样从这支固定的箭头读出示波器上的电压？先补回随时间旋转的因子 $e^{j\omega t}$，再取实轴投影并乘以 $\sqrt2$。

$$
u(t)=\sqrt2\,\operatorname{Re}\!\left\{\overline U e^{j\omega t}\right\}.
\tag{5}
$$

例如 $\overline U=220\angle 30^\circ\ \mathrm V$，其实部约为 190.5 V，虚部为 110 V。在 $t=0$ 时，瞬时值约为 $190.5\sqrt2=269.4\ \mathrm V$。虚部记录了波形的时间信息，电路中并没有第二路“虚电压”。

### 交互案例一：从箭头读出波形

先把初相角调到 −90°，再把时间从 0 拖到 5 ms。观察旋转箭头的实轴投影从 0 增至 220 V，同时波形上的点从 0 升至约 311 V。保持时间不变，改变初相角，看看哪一个读数始终不变。

<iframe src="./circuit_basics_2_ACvector.html?projection" title="有效值相量、旋转投影与瞬时电压" loading="lazy" style="display:block;width:100%;height:610px;border:0"></iframe>

## 4. 两段电压的有效值怎样相加？

沿相同的参考方向，$u(t)=u_1(t)+u_2(t)$。式（5）中的旋转因子相同，可以提到括号外，因此只需把两支相量的实部、虚部分别相加。

$$
\begin{aligned}
\overline U&=\overline U_1+\overline U_2
=220-j220\ \mathrm V,\\
U&=\sqrt{220^2+220^2}\ \mathrm V\approx311.1\ \mathrm V,\\
u(t)&=440\cos(100\pi t-45^\circ)\ \mathrm V .
\end{aligned}
\tag{6}
$$

这就解释了开头的读数。**合成电压的峰值是 440 V，有效值约为 311 V。** 这里的 311 V 恰巧也等于单段电压的峰值，两者对应不同的波形。

若两支相量的夹角为 $\delta$，将合成向量的两个坐标分别平方再相加，得到

$$
U^2=U_1^2+U_2^2+2U_1U_2\cos\delta .
\tag{7}
$$

只有同相时，两个非零有效值才能直接相加。相差 90° 时交叉项消失，相差 180° 时两者相减后取绝对值。

### 交互案例二：让两段电压互相抵消

保持第一段为 $220\angle0^\circ\ \mathrm V$。把第二段依次调到同相、正交和反相，比较合成箭头和合成波形。再保持反相，把第二段调到 180 V，预测电压表的读数，然后用下图验证。

<iframe src="./circuit_basics_2_ACvector.html?sum" title="同频电压的相量相加与波形逐点相加" loading="lazy" style="display:block;width:100%;height:610px;border:0"></iframe>

反相时，第二段在每个时刻都抵消第一段的一部分，剩下 $40\angle0^\circ\ \mathrm V$。若第二段增至 240 V，合成有效值为 20 V，合成方向则反转了 180°。

## 5. 从电压相加到电压与电流的相位差

如果把 50 Hz 和 150 Hz 的正弦波相加，两支箭头旋转的速度不同，夹角一直在变，式（5）中就提不出共同的旋转因子。上一篇的方波和三角波仍可按均方根定义求有效值，分析相位时则需要按频率分别处理。

同频的电压和电流可以共用相位参考。设 $\overline U_L=220\angle0^\circ\ \mathrm V$，$\overline I_L=(8-j6)\ \mathrm A$。电流表读出 $\sqrt{8^2+6^2}=10\ \mathrm A$，电流相角约为 $-36.87^\circ$。其中与电压同相的电流分量只有 8 A。下一篇将从瞬时功率的周期平均值出发，解释功率表为什么读出 $220\times8=1760\ \mathrm W$。

上一篇 [交流电的有效值](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_1_AC/) · 下一篇 [交流电的复功率](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_3_ACPower/)
