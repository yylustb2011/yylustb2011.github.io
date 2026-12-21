---
title: 潮流自学 · 01 从电路守恒到交流相量
date: 2026-12-20 00:58:00
categories: [电力系统, 电路理论]
tags: [潮流自学, 潮流计算, 交流电路]
permalink: posts/Power_Systems/Circuit_Theory/Flow_1_Phasors/
local_assets: [flow-lab.html]
math: true
---

同一条线路先接直流，再接正弦交流。用电荷和能量守恒解释 20 V 压降，再把两条波形写成两个复数。

<!-- more -->

[返回路线总览](/posts/Power_Systems/Circuit_Theory/Flow_0_Roadmap/)　·　第 1 单元 / 共 8 单元

## 例 01　电流连续，电压沿回路分配

电压是两点间的电位差，单位 V。电流是单位时间通过截面的电荷量，单位 A。电阻用 Ω 计量，功率用 W 计量，1 W 表示每秒转移 1 J 能量。

画出闭合回路。电源正端经过线路电阻 $R_\ell=1\ \Omega$、负载电阻 $R_L=10\ \Omega$ 再回到负端，电源电压 $U_s=220$ V。往返导线的电阻都已计入 $R_\ell$。

### 先标电位，再讨论压降

```text
                线路电流 Iℓ →
   a ●────────[ 线路电阻 Rℓ ]──────● b
     │                             │ +
   + │                             │
   电源 Us                       负载电阻 RL    ↓ IL
   − │                             │
   o ●─────────────────────────────● o′
                理想回线           −
```

$o$ 与 $o'$ 用理想导线相连，电位相等，选作 0 V。设各点电位为 $v_a,v_b,v_o$。电源电压 $U_s=v_a-v_o$，负载端电压 $U_L=v_b-v_o$，线路压降 $U_\ell=v_a-v_b$。把最后两项相加，中间的 $v_b$ 消掉，因此 $U_s=U_\ell+U_L$。沿相反方向列式，三个符号同时反转，结果不变。

1. 标出电流方向。导线的连接点叫节点，连接两个节点的一段电路叫支路。由电荷守恒，流入节点的电流之和等于流出之和，这就是基尔霍夫电流定律（KCL）。
2. 沿回路走一圈，所有电位升降代数和为零，这就是基尔霍夫电压定律（KVL）。由欧姆定律，电阻压降等于电阻乘电流。
3. 直流功率等于电压乘电流。将回路电压方程乘以线路电流，用每秒能量的去向检查结果。

$$
\begin{aligned}
I_\ell&=I_L=\frac{U_s}{R_\ell+R_L}=20\ \mathrm A,\\
U_L&=U_s-R_\ell I_\ell=200\ \mathrm V,\\
U_sI_\ell&=U_LI_L+R_\ell I_\ell^2 .
\end{aligned}
\tag{1}\label{eq:f01-balance}
$$

### 为什么 220 = 20 + 200，乘以 20 后又代表什么

电流为 20 A，意味着一秒通过任一截面的电荷量为 20 C。由 $1\ \mathrm V=1\ \mathrm{J/C}$，可以用两种尺度读同一个回路。

| 观察尺度 | 电源提供 | 线路发热 | 负载吸收 |
| --- | ---: | ---: | ---: |
| 每通过 1 C 电荷 | 220 J | 20 J | 200 J |
| 按 20 C/s 计，每秒 | 4 400 J | 400 J | 4 000 J |
| 对应功率 | $P_s=U_sI_\ell$ | $P_{\rm loss}=R_\ell I_\ell^2$ | $P_L=U_LI_L$ |

电压关系乘以公共电流，单位就由 J/C 变成 J/s，得到式 $\eqref{eq:f01-balance}$ 的功率平衡。负载得到约 90.91% 的电源功率，其余 9.09% 在线路中转化为热。**电流守恒约束电荷如何流动，功率平衡说明能量去了哪里。**

### 改变一个条件再算

**第一问**　把负载单独接到可调电源上，端电压从 200 V 降到 160 V。若固定 $R_L=10\ \Omega$，则 $I_L=16$ A，$P_L=2560$ W。若控制器维持 $P_L=4000$ W，则 $I_L=25$ A。两者在原来的 200 V 下都取 20 A。回到原线路后，$U_L$ 还要满足 KVL，[例 07](/posts/Power_Systems/Circuit_Theory/Flow_3_Models/)会把这两个条件联立起来。

**第二问**　把线路电阻改成 2 Ω，负载电阻保持不变，结果约为 18.33 A、183.33 V、672.22 W 线损。电流平方降到原来的约 84%，电阻却加倍，故两者乘积增大。

[打开直流回路](/posts/Power_Systems/Circuit_Theory/Circuit_demo/circuit-dc.html)。线路电阻固定为 1 Ω，拖动滑轨改变负载端电压，观察反算出的负载电阻。上面的 2 Ω 练习需要另行手算。

## 例 02　交流电压有效值由等效发热量决定

只把电源换为 $u_s(t)=220\sqrt2\cos(100\pi t)$ V。先在横轴标出 0、5、10、15、20 ms，再填入瞬时值。一个周期平均电压是零，为什么电阻还会发热？

### 把发热量相同的直流电流作为标准

频率 $f$ 是每秒完成的周期数，周期 $T=1/f$，角频率 $\omega=2\pi f$ 表示每秒走过的弧度。小写 $i_L(t)$ 随时刻变化，$I_{L,m}$ 表示峰值，大写 $I_L$ 表示有效值。先令 $i_L(t)=I_{L,m}\cos\omega t$。

由瞬时欧姆定律 $u_L(t)=R_Li_L(t)$，电阻在时刻 $t$ 的发热功率为 $R_L i_L^2(t)$。反向时电压与电流一起反号，功率仍为正。让恒定直流 $I_L$ 在同一电阻、同样长的时间内产生相同热量，有

$$
\begin{aligned}
R_L I_L^2T&=\int_0^T R_Li_L^2(t)\,\mathrm dt,\\
I_L&=\sqrt{\frac1T\int_0^T i_L^2(t)\,\mathrm dt}.
\end{aligned}
\tag{2}\label{eq:f01-heat}
$$

式 $\eqref{eq:f01-heat}$ 的计算顺序是平方、取平均、开平方，即均方根（RMS）。对电压可由 $p(t)=u^2(t)/R$ 得到同样的定义。

$$
U_s=\sqrt{\frac1T\int_0^T u_s^2(t)\,\mathrm dt},\qquad T=20\ \mathrm{ms}.
\tag{3}\label{eq:f01-rms}
$$

### 正弦波的 $\sqrt2$ 从哪里来

利用 $\cos^2 x=(1+\cos 2x)/2$ 和 $\omega T=2\pi$，

$$
\frac1T\int_0^T\cos^2(\omega t)\,\mathrm dt
=\frac12+\frac{\sin(2\omega T)-\sin0}{4\omega T}=\frac12.
\tag{4}\label{eq:f01-cos}
$$

将式 $\eqref{eq:f01-cos}$ 代入式 $\eqref{eq:f01-rms}$，得到 $U_s=U_{s,m}/\sqrt2$。这里 $f=50$ Hz，峰值约 311.13 V，五个采样点依次约为 311.13、0、−311.13、0、311.13 V。有效值 220 V 与初相角无关。非正弦波应回到积分定义。

<iframe src="./flow-lab.html?rms" title="正弦电压、平方与均方根" loading="lazy" style="width:100%;height:390px;border:0"></iframe>

纯电阻时 $i_L(t)=u_s(t)/11$，电流有效值 20 A，平均线损仍为 400 W。

**检查**　若用峰值电流直接代入 $R_\ell I_\ell^2$，会把平均线损算成 800 W。说明哪一步遗漏了周期平均。

## 例 03　复数同时记录有效值和初相角

现在只给出一组负载端测量值，不沿用例 01 的电阻。电压有效值 200 V，电流有效值 25 A，电流峰值比电压峰值晚 2.048 ms，频率为 50 Hz。

1. 用 $\Delta t/T$ 算出电流滞后约 36.87°。取电压初相角为零。
2. 令 $j^2=-1$。把 $A\angle\theta$ 画成横坐标 $A\cos\theta$、纵坐标 $A\sin\theta$ 的箭头。
3. 练习取模、共轭和相除。取模求长度，共轭改变虚部符号，两个复数相除时幅值相除、相角相减。

$$
\overline U_L=200\angle0^\circ,\quad
\overline I_L\approx20-j15,\quad
\frac{\overline U_L}{\overline I_L}\approx6.4+j4.8\ \Omega .
\tag{5}\label{eq:f01-phasor}
$$

### 相量怎样还原成电表以外的瞬时读数

欧拉公式 $e^{j\theta}=\cos\theta+j\sin\theta$ 将平面旋转写成复数乘法。对同频正弦量，令 $\overline U_L=U_Le^{j\theta_u}$、$\overline I_L=I_Le^{j\theta_i}$。相量的长度用有效值，回到波形时还要乘 $\sqrt2$。

$$
\begin{aligned}
u_L(t)&=\sqrt2\,\operatorname{Re}(\overline U_Le^{j\omega t}),\\
i_L(t)&=\sqrt2\,\operatorname{Re}(\overline I_Le^{j\omega t})
\approx\sqrt2(20\cos\omega t+15\sin\omega t).
\end{aligned}
\tag{6}\label{eq:f01-rebuild}
$$

由式 $\eqref{eq:f01-rebuild}$，在 $t=0$ 时，电压到达峰值，电流约为 28.28 A，尚未达到自身峰值 35.36 A。虚部 $-15$ A 表示与参考方向正交的分量。将两个分量按勾股定理合成，有 $\sqrt{20^2+15^2}=25$ A。

**再做一次**　把电压、电流相量换成讲义第 4 页的 $220+j0$ V 和 $8-j6$ A。电流有效值为 10 A，滞后角仍为 $\arctan(6/8)\approx36.87^\circ$。下一篇用它求功率。

在[相量演示](/posts/Power_Systems/Circuit_Theory/Circuit_demo/circuit-phasors.html)里拖动时间，两个箭头同步旋转。式 $\eqref{eq:f01-phasor}$ 已省去共同的旋转因子，所以相量保持不变。

{% note success %}
**本单元交付**　一张功率收支表、一个周期的五个采样点和一张相量图。能解释电压 200 V、峰值约 282.84 V、相量实部 200 V 分别用了什么条件，再进入 RLC 电路。
{% endnote %}

---

[学习路线](/posts/Power_Systems/Circuit_Theory/Flow_0_Roadmap/) · 下一单元 [02 串联 RLC、复功率与无功补偿](/posts/Power_Systems/Circuit_Theory/Flow_2_Rlc/)
