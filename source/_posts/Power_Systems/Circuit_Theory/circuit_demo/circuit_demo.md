---
title: 电路理论 · 01 从 220 V 到 200 V，读懂电路守恒、相量与功率三角形
date: 2026-12-19 21:33:00
categories: [电力系统, 电路理论]
tags: [电路基础, 交流电路, 相量, 复功率, 潮流计算]
permalink: posts/Power_Systems/Circuit_Theory/Circuit_demo/
index_img: /img/index/circuit.svg
local_assets:
  - circuit-dc.html
  - circuit-phasors.html
  - circuit-power.html
  - circuit-diagrams.js
  - circuit-frame.js
  - circuit-frames.css
  - circuits.css
math: true
---

电源电压为 220 V，负载端电压为什么只有 200 V？同样吸收 4 kW，负载电流为什么可能是 20 A、25 A，甚至 200 A？先沿一条直流线路追踪电流、电压和功率，再看交流电路中相位差带来的变化。

<!-- more -->

<link rel="stylesheet" href="./circuit-frames.css">

**先认下标。** $s$ 表示电源，$\ell$ 表示线路，$L$ 表示负载。下标 $L$ 与单独表示电感量的 $L$ 可由位置区分。电源功率按送出为正，负载功率按吸收为正。

| 位置 | 电压 | 电流 | 电阻 | 有功功率 |
| --- | --- | --- | --- | --- |
| 电源 | 电源电压 $U_s$ | 电源电流 $I_s$ | 本文取理想电源 | 电源送出 $P_s$ |
| 线路 | 线路压降 $U_\ell$ | 线路电流 $I_\ell$ | 线路电阻 $R_\ell$ | 线路损耗 $P_{\rm loss}$ |
| 负载 | 负载端电压 $U_L$ | 负载电流 $I_L$ | 负载电阻 $R_L$ | 负载吸收 $P_L$ |

直流时大写字母表示恒定值。交流时 $u_L(t)$、$i_L(t)$ 表示瞬时值，$U_L$、$I_L$ 表示有效值，$\overline{U}_L$、$\overline{I}_L$ 表示相量。上划线只标在量的字母上，下标保留。

## 案例一：电压和功率的传递

理想直流电源 $U_s=220\ \mathrm V$、线路电阻 $R_\ell=1\ \Omega$、负载电阻 $R_L=10\ \Omega$ 依次串联。去线和回线的电阻都计入 $R_\ell$，下方的理想回线取零电位。

**先看图。** 电流箭头指向负载。拖动 $U_L$ 滑轨时，保持 $U_s$、$R_\ell$ 不变，反算需要的 $R_L$。点“空载”观察线路压降，再点“200 V”回到原题。

<iframe class="circuit-lab circuit-loop" src="./circuit-dc.html" title="直流串联回路，负载端电压改变时各元件旁的读数同步更新" loading="lazy"></iframe>

### 1.1 基尔霍夫电流定律（KCL）

电流表示单位时间通过导线截面的电荷量，1 A 表示每秒通过 1 C 电荷。把导线的连接点叫作节点。由电荷守恒，集总电路中流入节点的电流之和等于流出节点的电流之和。

$$
\sum I_{\rm in}=\sum I_{\rm out}
\quad\Longrightarrow\quad I_s=I_\ell=I_L .
\tag{1}\label{eq:basic-kcl}
$$

本例没有分支，因此三个位置的电流相等。若负载内有两条并联支路，电流分别为 12 A 和 8 A，按式 $\eqref{eq:basic-kcl}$，负载电流为 $I_L=12+8=20$ A，线路电流也为 20 A。

**结论**　串联各处电流相等，分支处按方向相加。负载消耗电能，流入和流出的电荷量仍然相等。

### 1.2 基尔霍夫电压定律（KVL）

电压表示两点的电位差，1 V 对应每库仑电荷 1 J 的能量差。沿闭合回路走一圈，所有电压升降的代数和为零。从电源负端出发，电位先升高 $U_s$，再依次降低 $U_\ell$ 和 $U_L$。

电阻满足欧姆定律。将 $U_\ell=R_\ell I_\ell$、$U_L=R_L I_L$ 代入回路方程，并用式 $\eqref{eq:basic-kcl}$ 消去 $I_\ell$，得到

$$
\begin{aligned}
U_s-U_\ell-U_L&=0,\\
I_L=I_\ell&=\frac{U_s}{R_\ell+R_L}=\frac{220}{1+10}=20\ \mathrm A,\\
U_\ell&=1\times20=20\ \mathrm V,\\
U_L&=220-20=200\ \mathrm V.
\end{aligned}
\tag{2}\label{eq:basic-kvl}
$$

用负载一侧再验算一次，$U_L=10\times20=200$ V。滑轨按相反方向计算，先给定 $U_L$，再求 $I_\ell=(U_s-U_L)/R_\ell$ 和 $R_L=U_L/I_L$。空载时 $I_L=0$，图中用 $R_L\to\infty$ 表示开路。

**结论**　电源与负载端相差的 20 V 就是线路压降。空载时线路电流为零，即使线路电阻仍在，两端电压也相等。

### 1.3 功率平衡与功率传递

功率表示单位时间转移或转换的能量，1 W 等于 1 J/s。将式 $\eqref{eq:basic-kvl}$ 中的电压平衡两边同乘 $I_\ell$，得到

$$
\begin{aligned}
P_s&=P_L+P_{\rm loss},\\
U_s I_s&=U_L I_L+R_\ell I_\ell^2,\\
4400\ \mathrm W&=4000\ \mathrm W+400\ \mathrm W .
\end{aligned}
\tag{3}\label{eq:basic-balance}
$$

每秒电源送出 4 400 J，负载吸收 4 000 J，线路发热消耗 400 J。持续一小时，线路损失的电能为 $0.4\ \mathrm{kW}\times1\ \mathrm h=0.4\ \mathrm{kWh}$。

**试算。** 单独把线路电阻增至 $R_\ell=2\ \Omega$，保持 $R_L=10\ \Omega$。由式 $\eqref{eq:basic-kvl}$，$I_\ell=220/12\approx18.33$ A，$U_L\approx183.33$ V。代入式 $\eqref{eq:basic-balance}$，$P_{\rm loss}=2(220/12)^2\approx672.22$ W。

**结论**　线路损耗同时取决于线路电阻和线路电流的平方。电流减小而电阻增大时，要代入两者才能判断损耗如何变化。

{% note success %}
**案例一小结**　先用 KCL 确认哪些电流相等，再用 KVL 分配电压，最后用功率平衡验算。初始工作点同时满足 220 V = 20 V + 200 V 和 4 400 W = 400 W + 4 000 W。
{% endnote %}

## 案例二：恒功率负载的两个电压解

保留 $U_s=220$ V、$R_\ell=1\ \Omega$，把负载改为始终吸收 $P_L=4000$ W 的理想恒功率负载。先比较两种负载在相同端电压下的反应。

| 负载模型 | 负载电流 $I_L$ | $U_L=200$ V | 假设 $U_L=160$ V |
| --- | --- | ---: | ---: |
| 恒电阻 $R_L=10\ \Omega$ | $U_L/R_L$ | 20 A | 16 A |
| 恒功率 $P_L=4000$ W | $P_L/U_L$ | 20 A | 25 A |

表中 160 V 仅用来比较负载特性。要成为实际工作点，负载还必须满足线路的电压、电流关系。

### 2.1 恒功率约束使电压方程变为非线性方程

负载端电压降低时，恒功率负载要吸收更大的电流。这又会增加线路压降。将 $I_\ell=I_L=P_L/U_L$ 代入式 $\eqref{eq:basic-kvl}$。以下数值分别采用 V、A、Ω 和 W。

$$
\begin{aligned}
U_L&=U_s-R_\ell\frac{P_L}{U_L}=220-\frac{4000}{U_L},\\
U_L^2-220U_L+4000&=0,\\
(U_L-200)(U_L-20)&=0.
\end{aligned}
\tag{4}\label{eq:basic-pq}
$$

| 工作点 | $U_L$ | $I_L=I_\ell$ | $P_L$ | $P_{\rm loss}$ | $P_s$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 高电压解 | 200 V | 20 A | 4 kW | 0.4 kW | 4.4 kW |
| 低电压解 | 20 V | 200 A | 4 kW | 40 kW | 44 kW |

两个解都满足功率平衡。从空载的 220 V 逐步增加负载功率时，通常先关注与空载状态连续相连的高电压解。低压大电流可能超出设备允许范围，实际设备也未必能在 20 V 时维持恒功率。

**结论**　已知负载功率，负载端电压仍可能有多个解。两个解的电流相差 10 倍，线路损耗相差 100 倍。

### 2.2 线路传输极限决定电压解的个数

由线路电流 $I_\ell=(U_s-U_L)/R_\ell$，可以反过来问，每个 $U_L$ 对应多少可传递的负载功率？

$$
P_L(U_L)=\frac{U_L(U_s-U_L)}{R_\ell}
=\frac{U_s^2}{4R_\ell}-\frac{(U_L-U_s/2)^2}{R_\ell}.
\tag{5}\label{eq:basic-peak}
$$

式 $\eqref{eq:basic-peak}$ 的平方项在 $U_L=U_s/2=110$ V 时为零，负载功率达到最大值 $P_{L,\max}=220^2/(4\times1)=12\,100$ W。

**拖动滑轨扫描线路特性。** 实心点是选中的工作点，空心点是相同功率下的另一个工作点。图中 $R_{\rm eq}=U_L/I_L$ 仅表示该点的电压电流比。恒功率负载没有固定的 $R_L$。只有 $P_L=4000$ W 的点满足本题的功率要求。

<iframe class="circuit-lab circuit-curve" src="./circuit-dc.html?curve" title="负载端电压与负载功率曲线，比较同功率下的两个电压解" loading="lazy"></iframe>

- 4 kW 低于峰值，水平线与曲线交于 20 V 和 200 V，对应式 $\eqref{eq:basic-pq}$ 的两个解。
- 12.1 kW 等于峰值，两解在 110 V 处重合。此时线路损耗也达到 12.1 kW。
- 13 kW 高于峰值，没有实数电压解。

**结论**　给定正的负载功率后，水平线与曲线的交点数就是电压解的个数。12.1 kW 是本模型的数学极限，实际运行还要检查电压和电流限制。

### 2.3 不动点迭代的收敛性取决于工作点

从空载电压 $U_L^{(0)}=220$ V 出发，每轮先按负载功率计算电流，再按线路压降更新电压。括号中的上标是迭代轮次。

$$
I_L^{(k)}=\frac{4000}{U_L^{(k)}},\qquad
U_L^{(k+1)}=220-1\times I_L^{(k)}.
\tag{6}\label{eq:basic-iteration}
$$

第一轮 $I_L^{(0)}=4000/220\approx18.18$ A，所以 $U_L^{(1)}\approx201.82$ V。重复式 $\eqref{eq:basic-iteration}$，得到

| 轮次 $k$ | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| $U_L^{(k)}$ / V | 220 | 201.818182 | 200.180180 | 200.018002 | 200.001800 | 200.000180 |

把最后一轮结果代回原方程，两边仅差约 0.000162 V。更新函数 $g(U_L)=220-4000/U_L$ 的斜率为 $4000/U_L^2$。在 200 V 附近，小误差每轮约缩小到原来的 0.1 倍。在 20 V 附近，小误差约放大到 10 倍。

**结论**　这套迭代在高电压解附近收敛，在低电压解附近通常会离开该解。判断实际电路的动态稳定性还需要设备的动态模型。

{% note success %}
**案例二小结**　先判断方程有几个解，再判断求解方法能找到哪个解，最后检查该解是否满足设备限制。迭代失败本身不足以证明方程无解。
{% endnote %}

## 重要概念：交流电的向量化

把案例一的电源换成频率 $f=50$ Hz、有效值 $U_s=220$ V 的正弦交流电源。一个周期 $T=1/f=20$ ms，角频率 $\omega=2\pi f=100\pi$ rad/s。先保持 $R_\ell=1\ \Omega$、$R_L=10\ \Omega$。

### 3.1 有效值由等效发热量决定

令电源电压在 $t=0$ 时达到正峰值，则

$$
u_s(t)=\sqrt2 U_s\cos(\omega t)=220\sqrt2\cos(100\pi t)\ \mathrm V .
\tag{7}\label{eq:basic-wave}
$$

式 $\eqref{eq:basic-wave}$ 的峰值约为 311 V，一个周期的平均值却是零。电流正向和反向时电阻都会发热，因此比较发热量要平均电流的平方。

$$
\begin{aligned}
I_L&=\sqrt{\frac1T\int_0^T i_L^2(t)\,\mathrm dt},\\
P_L&=\frac1T\int_0^T R_Li_L^2(t)\,\mathrm dt=R_L I_L^2 .
\end{aligned}
\tag{8}\label{eq:basic-rms}
$$

式 $\eqref{eq:basic-rms}$ 的顺序是平方、平均、开方，英文简称 RMS。电压有效值同理。正弦波的 $\cos^2$ 在一个周期内平均为 $1/2$，所以峰值等于有效值的 $\sqrt2$ 倍。其他波形不能直接套用这一比例。

本例中 $i_L(t)=u_s(t)/(R_\ell+R_L)$，因此 $I_L=20$ A，$U_L=200$ V，$P_{\rm loss}=400$ W。

**结论**　正弦电源标注的 220 V 是有效值。有效值相同的直流和交流流过同一电阻时，平均发热功率相同。

### 3.2 交流电压和交流电流的向量化

接下来只看负载端。设负载端电压和负载电流的初相角分别为 $\theta_u$、$\theta_i$，约定 $\varphi=\theta_u-\theta_i$。$\varphi>0$ 表示负载电流滞后，$\varphi<0$ 表示负载电流超前。

$$
\begin{aligned}
u_L(t)&=\sqrt2 U_L\cos(\omega t+\theta_u),\\
i_L(t)&=\sqrt2 I_L\cos(\omega t+\theta_i).
\end{aligned}
\tag{9}\label{eq:basic-time}
$$

把同频波形共有的旋转因子暂时省略，用平面上的箭头记录有效值和初相角。这根箭头叫**相量**。在复平面中，横坐标是实部，纵坐标是虚部，$j^2=-1$。

$$
\begin{aligned}
\overline{U}_L&=U_L\angle\theta_u=U_L(\cos\theta_u+j\sin\theta_u),\\
\overline{I}_L&=I_L\angle\theta_i=I_L(\cos\theta_i+j\sin\theta_i).
\end{aligned}
\tag{10}\label{eq:basic-vector}
$$

取负载端电压为参考，$\theta_u=0^\circ$。令 $U_L=200$ V、$I_L=25$ A、$\varphi\approx36.87^\circ$。根据式 $\eqref{eq:basic-vector}$，

$$
\begin{aligned}
\overline{U}_L&=200\angle0^\circ\ \mathrm V,\\
\overline{I}_L&\approx25(0.8-j0.6)=20-j15\ \mathrm A,\\
I_L&=\sqrt{20^2+15^2}=25\ \mathrm A.
\end{aligned}
\tag{11}\label{eq:basic-current}
$$

向右 20 A 和向下 15 A 是互相垂直的两个分量。由式 $\eqref{eq:basic-time}$，电流峰值比电压峰值晚 $\Delta t=T\varphi/360^\circ\approx2.05$ ms。

**相位差滑轨调了哪个元件？** 本图用一个 200 V 的理想交流电源直接驱动串联负载，省去线路。固定 $I_L=25$ A，负载阻抗的大小必须保持 $U_L/I_L=8\ \Omega$。改变相位差时，图中同时调整负载电阻 $R_L$ 和负载电抗 $X_L$。

$$
Z_L=\frac{\overline{U}_L}{\overline{I}_L}
=8\angle\varphi\ \Omega,\qquad
R_L=8\cos\varphi\ \Omega,\quad X_L=8\sin\varphi\ \Omega .
\tag{12}\label{eq:series-control}
$$

<iframe class="circuit-lab circuit-phasors" src="./circuit-phasors.html" title="串联负载电路、正弦波与旋转向量，调节相位差和观察时刻" loading="lazy"></iframe>

- **滞后 36.87°** 时，$R_L\approx6.4\ \Omega$，$X_L\approx4.8\ \Omega$。串联电感量 $L=X_L/\omega\approx15.28$ mH。把时间拖到 2.05 ms，电流接近峰值 35.36 A。
- **同相** 时，$R_L=8\ \Omega$，$X_L=0$。图中只保留电阻，两条归一化波形重合。
- **超前 36.87°** 时，$R_L\approx6.4\ \Omega$，$X_L\approx-4.8\ \Omega$。串联电容量 $C=-1/(\omega X_L)\approx663.14$ μF，电流相量约为 $20+j15$ A。

圆中箭头的长度均归一化为 1，各自在实轴上的投影对应波形图中的瞬时值与峰值之比。拖动时间 $t$ 时，两根箭头一起转，夹角不变。静止的相量已经去掉了公共旋转因子，所以相量读数不随观察时刻变化。

**结论**　相量用有效值和初相角描述同频正弦稳态量。式 $\eqref{eq:series-control}$ 固定了阻抗的大小，因此只调一个电感、保持电阻不变，通常无法同时保持电流有效值不变。

### 3.3 单个元件相差 90°，组合电路可以有任意中间相角

先区分两个参照。电感电流相对**电感自身两端的电压**滞后 90°，电容电流相对**电容自身两端的电压**超前 90°。我们关心的 $\varphi$ 则是整个负载两端的电压与负载电流之间的相位差。

| 理想元件 | 阻抗 | 电流相对本元件电压 |
| --- | --- | --- |
| 电阻 | $R_L$ | 同相 |
| 电感 | $j\omega L$ | 滞后 90° |
| 电容 | $1/(j\omega C)$ | 超前 90° |

以封面中的串联 RLC 负载为例，三种元件流过同一电流。取电流方向为临时参考轴，电阻电压向右、电感电压向上、电容电压向下。**相加的是电压向量，不能把三个相角直接相加。**

$$
\begin{aligned}
Z_L&=R_L+jX_L,\quad X_L=\omega L-\frac{1}{\omega C},\\
\varphi&=\arg Z_L=\arctan\frac{X_L}{R_L}\quad (R_L>0).
\end{aligned}
\tag{13}\label{eq:basic-angle}
$$

例如串联电阻与电感，若 $R_L=6.4\ \Omega$、$\omega L=4.8\ \Omega$，电阻电压有效值为 $25\times6.4=160$ V，电感电压有效值为 $25\times4.8=120$ V。合成后 $U_L=\sqrt{160^2+120^2}=200$ V，相角为 $\arctan(120/160)\approx36.87^\circ$。这就解释了图中的 36.87°。

对串联 RL 负载，固定 $R_L$ 时，只调电感量 $L$ 也能连续改变相角，此时 $I_L=U_L/\sqrt{R_L^2+(\omega L)^2}$ 会跟着改变。式 $\eqref{eq:basic-angle}$ 中若感抗与容抗抵消，则 $\varphi=0^\circ$，即串联谐振。

**结论**　对这里的无源串联负载，$R_L>0$ 时相角可在 $-90^\circ$ 与 $90^\circ$ 之间连续变化。纯电感、纯电容分别对应两个端点。

{% note success %}
**本节小结**　先用有效值描述大小，再用相角描述波形的先后。调时间只改变观察位置，调相位差会改变等效电路。确定需要调哪些元件前，先看电压、电流中哪些量固定。
{% endnote %}

## 重要概念：功率三角形

仍采用单相正弦稳态。负载电流的参考方向流入负载端电压的正端，沿用 $\varphi=\theta_u-\theta_i$。

### 4.1 瞬时功率的周期平均值就是有功功率

将式 $\eqref{eq:basic-time}$ 的两个瞬时值相乘，用积化和差公式得到

$$
\begin{aligned}
p_L(t)&=u_L(t)i_L(t)\\
&=U_LI_L\cos\varphi+U_LI_L\cos(2\omega t+\theta_u+\theta_i).
\end{aligned}
\tag{14}\label{eq:basic-instant}
$$

式 $\eqref{eq:basic-instant}$ 中第二项以两倍频率起伏，一周期内平均为零。第一项就是有功功率 $P_L$。若相位差为 $\pm90^\circ$，理想储能元件在周期内吸收能量再送回电路，平均净吸收为零。

**结论**　在相同的 $U_L$ 与 $I_L$ 下，$\varphi=0^\circ$ 时有功功率最大。第 3.2 节从同相调至滞后 36.87°，有功功率就从 5 kW 降至 4 kW。

### 4.2 复功率的实部和虚部分别是有功与无功

复数取共轭会把虚部变号，相角随之反号。本文用上划线表示复数量，用星号表示共轭。电压相量乘以电流相量的共轭，得到的角度正好是电压角减电流角。

$$
\begin{aligned}
\overline{S}_L&=\overline{U}_L\,\overline{I}_L^{*}
=U_LI_L\angle(\theta_u-\theta_i)\\
&=U_LI_L\cos\varphi+jU_LI_L\sin\varphi=P_L+jQ_L.
\end{aligned}
\tag{15}\label{eq:basic-complex}
$$

| 物理量 | 计算式 | 意义 |
| --- | --- | --- |
| 有功功率 $P_L$ | $U_LI_L\cos\varphi$ | 每秒平均净吸收的能量，单位 W |
| 无功功率 $Q_L$ | $U_LI_L\sin\varphi$ | 反映电源与储能元件之间的能量往返，单位 var |
| 视在功率 $S_L$ | $\lvert\overline{S}_L\rvert=U_LI_L$ | 由有效值决定的容量需求，单位 VA |
| 功率因数 $\mathrm{PF}$ | $P_L/S_L=\cos\varphi$ | 有功功率占视在功率的比例，无单位 |

横边为 $P_L$，竖边为有符号的 $Q_L$，斜边长为 $S_L$，三者构成功率三角形。

$$
S_L^2=P_L^2+Q_L^2,\qquad I_L=\frac{\sqrt{P_L^2+Q_L^2}}{U_L}.
\tag{16}\label{eq:basic-triangle}
$$

代入式 $\eqref{eq:basic-current}$，$\overline{S}_L=200(20+j15)=4000+j3000$ VA。有功功率 4 kW、无功功率 3 kvar、视在功率 5 kVA，功率因数为 0.8。电流相量向下，功率三角形向上，原因就是式 $\eqref{eq:basic-complex}$ 中的共轭。

**结论**　从有功轴转向复功率向量的有向角就是前面的相位差 $\varphi$。负载电流滞后时 $Q_L>0$，超前时 $Q_L<0$。功率因数相同的两种负载可以有相反的无功功率。

### 4.3 固定有功功率时，无功功率决定相角和线路损耗

这一节固定 $U_L=200$ V、$P_L=4$ kW、$f=50$ Hz，允许 $I_L$ 改变。由式 $\eqref{eq:basic-complex}$ 可知

$$
\tan\varphi=\frac{Q_L}{P_L},\qquad
\varphi=\arctan\frac{Q_L}{P_L}\quad(P_L>0).
\tag{17}\label{eq:q-to-angle}
$$

**无功滑轨调的是哪个元件？** 让一个负载电阻 $R_L=U_L^2/P_L=10\ \Omega$ 始终接在 200 V 两端，这条支路固定吸收 4 kW。再并联一条理想电感或电容支路。两条支路端电压相同，储能支路只改变无功功率。

$$
\begin{aligned}
Q_L>0:\quad Q_L&=\frac{U_L^2}{\omega L}, &L&=\frac{U_L^2}{\omega Q_L},\\
Q_L<0:\quad Q_L&=-\omega C U_L^2, &C&=\frac{-Q_L}{\omega U_L^2}.
\end{aligned}
\tag{18}\label{eq:parallel-control}
$$

图中 $Q_L$ 用 kvar 显示，代入式 $\eqref{eq:parallel-control}$ 时先换成 var。线路电阻 $R_\ell=1\ \Omega$，为维持负载端电压不变，允许电源电压随之调整。

<iframe class="circuit-lab circuit-power" src="./circuit-power.html" title="调节并联电感或电容，观察负载无功功率、相位差与线路损耗" loading="lazy"></iframe>

1. **调到 +3 kvar**，并联电感量 $L\approx42.44$ mH。由式 $\eqref{eq:q-to-angle}$，$\varphi=\arctan(3/4)\approx36.87^\circ$，负载电流滞后。
2. **调到零**，断开储能支路，只剩 10 Ω 电阻。此时 $\varphi=0^\circ$，$I_L=20$ A，$P_{\rm loss}=400$ W。
3. **调到 −3 kvar**，并联电容量 $C\approx238.73$ μF。此时 $\varphi\approx-36.87^\circ$，负载电流超前。

**为什么第 3.2 节的电感量是 15.28 mH，这里却是 42.44 mH？** 第 3.2 节的电感与电阻串联，电感两端只有 120 V，流过 25 A。这里电感与电阻并联，电感两端有 200 V，支路电流只有 $3000/200=15$ A。两种接法在 50 Hz、同一个负载端工作点上都能得到 $\overline{I}_L=20-j15$ A，内部元件的电压和电流却不同。

由式 $\eqref{eq:basic-triangle}$，当 $\lvert Q_L\rvert$ 从 0 增至 3 kvar 时，$I_\ell=I_L$ 从 20 A 增至 25 A，$P_{\rm loss}$ 从 400 W 增至 625 W，增幅为 56.25%。在 $Q_L=3$ kvar 时，$\overline{U}_s=200+1(20-j15)=220-j15$ V，故 $U_s\approx220.51$ V。式中的 220 V 只是实部。

**结论**　当 $U_L$ 和正的 $P_L$ 固定时，$Q_L$ 的符号决定电流超前还是滞后，绝对值决定电流大小。无功功率通过增大线路电流而增加线路损耗。

{% note success %}
**本节小结**　两条滑轨通过同一个相位差联系起来。第 3.2 节固定视在功率，调相角时有功和无功都变。第 4.3 节固定有功功率，调无功时相角、视在功率和电流都变。比较时先核对两图的固定条件。
{% endnote %}

## 小结：从功率守恒到两节点交流潮流

{% note info %}
- **电流平衡**　先选参考方向，在每个节点列 KCL。交流支路电流要按相量相加。
- **电压平衡**　沿回路列 KVL。交流线路压降与负载端电压可能方向不同，不能直接相加有效值。
- **功率平衡**　电源送出的有功功率等于负载吸收的有功功率加线路损耗。线路有电抗时还要核对无功平衡。
- **负载特性**　恒电阻和恒功率负载对电压下降的反应相反。恒功率约束可能让方程出现多解或无解。
- **相量与功率**　电流滞后对应正无功，超前对应负无功。相位差可以连续变化，单独知道功率因数无法判断超前或滞后。
- **潮流计算**　已知电源电压、线路阻抗和负载复功率，求负载端电压的大小与相角，再求电流和线路损耗。
{% endnote %}

把上面的关系写成两节点方程。令线路阻抗 $Z_\ell=R_\ell+jX_\ell$，线路电抗为 $X_\ell$，沿线路的电流方向取从电源流向负载。

1. **列电压与电流方程。** 由 KCL 和 KVL 得

$$
\overline{I}_s=\overline{I}_\ell=\overline{I}_L,\qquad
\overline{U}_s=\overline{U}_L+\underbrace{Z_\ell\overline{I}_\ell}_{\overline{U}_\ell}.
\tag{19}\label{eq:basic-ac}
$$

2. **检查功率平衡。** 将式 $\eqref{eq:basic-ac}$ 中的电压方程同乘 $\overline{I}_\ell^*$。令电源送出的复功率为 $\overline{S}_s=P_s+jQ_s$，得到

$$
\overline{S}_s=\overline{S}_L+Z_\ell I_\ell^2
\quad\Longrightarrow\quad
\begin{cases}
P_s=P_L+R_\ell I_\ell^2,\\
Q_s=Q_L+X_\ell I_\ell^2.
\end{cases}
\tag{20}\label{eq:basic-flow}
$$

式 $\eqref{eq:basic-flow}$ 的第一行就是式 $\eqref{eq:basic-balance}$ 的交流形式。第 4.3 节的线路只有电阻，所以 $Q_s=Q_L$。

3. **消去电流，求负载端电压。** 由式 $\eqref{eq:basic-complex}$ 反求负载电流，再代回线路方程。

$$
\overline{I}_L=\frac{P_L-jQ_L}{\overline{U}_L^*},\qquad
\overline{U}_L=\overline{U}_s-Z_\ell\frac{P_L-jQ_L}{\overline{U}_L^*}.
\tag{21}\label{eq:basic-two-bus}
$$

当 $X_\ell=Q_L=0$ 且两端电压同相时，式 $\eqref{eq:basic-two-bus}$ 退回案例二的 $U_L=220-4000/U_L$。进入交流系统后，还需要同时求出负载端电压的相角。

**自测。** 已知 $U_L=200$ V、$P_L=4$ kW、$\mathrm{PF}=0.8$，能判断无功功率的正负吗？

<details>
<summary>展开核对答案</summary>

只能算出 $S_L=5$ kVA、$\lvert Q_L\rvert=3$ kvar、$I_L=25$ A。还需知道负载电流超前还是滞后。若滞后则 $Q_L=3$ kvar，若超前则 $Q_L=-3$ kvar。两种情况下，1 Ω 线路上的损耗都是 625 W。

</details>

下一步可读[三相功率与线电流](/posts/Power_Systems/Power_System_Analysis/Power_1_Current/)，了解三相公式中的 $\sqrt3$ 从哪里来。
