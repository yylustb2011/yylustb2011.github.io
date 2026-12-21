---
title: 电路基础 · 02 交流电的复功率，220 V 乘以 10 A 为什么不一定是 2200 W？
date: 2026-12-21 11:35:00
categories: [电力系统, 电路理论]
tags: [电路基础, 交流电路, 相量, 复功率, 功率三角形, 无功功率]
permalink: posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_ACPower/
index_img: /img/index/circuit.svg
local_assets: [curcuit_basics_2_ACPower.html]
math: true
mermaid: true
---

> **引言**　同一台单相设备，电压表读 220 V，电流表读 10 A，功率表却只读 1760 W。三块表都准确。为什么直接相乘会得到 2200？能把两者的差值 440 当成无功功率吗？

<!-- more -->

> [上一篇](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_1_AC/)用有效值计算电阻的发热量。这次在电路中加入电感或电容。电压和电流到达峰值的时刻可以不同，设备有时还会把能量送回电源。要算一秒内净吸收了多少能量，必须先看两条波形在每个时刻的乘积。
>
> 本文先从能量推导有功功率，再把两条波形写成相量，解释共轭和无功的来历。接着用功率三角形判断一条线路要承载多大电流，最后拆开 RL、RC 和 RLC 电路，看看能量在电阻、电感、电容之间怎样流动。

{% mermaid data-compact %}
flowchart TD
    A["同一组电压与电流"] --> B["时域<br/>逐时刻相乘"]
    A --> C["相量<br/>记录有效值和初相角"]
    B --> D["一周期净能量除以周期<br/>得到有功 P"]
    C --> E["电压乘电流的共轭<br/>得到复功率 P + jQ"]
    D --> F["功率三角形<br/>联系 P、Q 与视在功率 S"]
    E --> F
    F --> G["从 S 算电流和线损"]
    F --> H["从 Q 看电感与电容的储能"]
{% endmermaid %}

全文讨论**单相、同频、正弦稳态**。下标 $L$ 表示负载端，$\ell$ 表示线路。大写 $U_L,I_L$ 是有效值，小写 $u_L(t),i_L(t)$ 是瞬时值。规定电流正方向从负载电压的参考正端流入，称为**关联参考方向**。

## 1. 瞬时功率与有功功率

### 1.1 为什么先相乘，再求平均

电压表示每单位电荷转移的能量，电流表示单位时间通过的电荷量。两者在**同一时刻**相乘，单位为 $(\mathrm{J/C})(\mathrm{C/s})=\mathrm W$。在很短的时间 $\mathrm dt$ 内，负载吸收的能量为 $\mathrm dE=p_L(t)\,\mathrm dt$。

$$
p_L(t)=u_L(t)i_L(t),\qquad
E_T=\int_0^T p_L(t)\,\mathrm dt,\qquad
P_L=\frac{E_T}{T}.
\tag{1}\label{eq:cp-energy}
$$

- $p_L(t)>0$ 时，能量从电源流入负载。
- $p_L(t)<0$ 时，能量从负载返回电源。
- 把功率曲线在零轴上方的面积减去下方面积的绝对值，得到一周期净吸收的能量 $E_T$，单位 J。

式 $\eqref{eq:cp-energy}$ 中的 $P_L$ 就是**有功功率**。在周期稳态下，电感和电容在周期末回到原来的储能状态，所以净吸收的能量可用来发热、做机械功等。在本文的理想 RLC 电路中，净消耗全部发生在电阻上。

**为什么不能先分别求平均？** 正弦电压和电流各自的周期平均值都为零。若接纯电阻，电压反向时电流也反向，两个负数相乘仍为正。分别求平均会丢掉两个量在同一时刻的符号关系。

### 1.2 两个正弦波相乘后，哪一项留了下来

设 $f=50$ Hz，周期 $T=1/f=20$ ms，角频率 $\omega=2\pi f$。用余弦表示正弦交流量，设电压、电流初相角分别为 $\alpha,\beta$，定义相角差 $\varphi=\alpha-\beta$（$\varphi>0$ 表示电流滞后电压，$\varphi<0$ 表示电流超前电压）。以下取最接近零的相角差，讨论的无源负载满足 $-90^\circ\le\varphi\le90^\circ$。

$$
\begin{aligned}
u_L(t)&=\sqrt2 U_L\cos(\omega t+\alpha),\\
i_L(t)&=\sqrt2 I_L\cos(\omega t+\beta).
\end{aligned}
\tag{2}\label{eq:cp-waves}
$$

- 用恒等式 $2\cos A\cos B=\cos(A-B)+\cos(A+B)$ 展开乘积，

  $$
    \begin{aligned}
    p_L(t) &=u_L(t)i_L(t)\\
    &=2U_L I_L\cos(\omega t+\alpha)\cos(\omega t+\beta)\\
    &=U_L I_L\cos(\alpha-\beta)
    +U_L I_L\cos(2\omega t+\alpha+\beta).
    \end{aligned}
    \tag{3}\label{eq:cp-product}
  $$

  式 $\eqref{eq:cp-product}$中
    - 第一项与时间无关。
    - 第二项以 100 Hz 振荡，在 20 ms 内走完两个周期。令 $\gamma=\alpha+\beta$，它的余弦因子的平均值为

$$
\frac1T\int_0^T\cos(2\omega t+\gamma)\,\mathrm dt
=\frac{\sin(4\pi+\gamma)-\sin\gamma}{2\omega T}=0 .
\tag{4}\label{eq:cp-mean}
$$

由式 $\eqref{eq:cp-energy}$ 和式 $\eqref{eq:cp-mean}$，瞬时功率求平均后只剩第一项。

$$
P_L=U_L I_L\cos\varphi .
\tag{5}\label{eq:cp-P}
$$

### 1.3 用一周期的能量核对功率表

取 $U_L=220$ V、$I_L=10$ A。若电流滞后电压约 $36.87^\circ$，即 $\cos\varphi=0.8$，由式 $\eqref{eq:cp-P}$ 得

$$
    \begin{aligned}
        P_L=&220\times10\times0.8=1760\ \mathrm W,\\
        E_T=&1760\times0.02=35.2\ \mathrm J .
    \end{aligned}
    \tag{6}\label{eq:cp-joule}
$$

式 $\eqref{eq:cp-joule}$ 说明
- 每周期净吸收 35.2 J。每秒净吸收 1760 J。
- 若电流与电压同相（$\varphi=0$），两个有效值不变，每周期则吸收 44 J。

{% note info %}
**先区分两种乘法。** 同一时刻的电压乘电流得到瞬时功率。两个有效值相乘得到视在功率。要从后者得到有功功率，还要知道电压和电流的相角差。
{% endnote %}

## 2. 复功率的时域含义与相量表达

### 2.1 把电流分成同相分量和正交分量

取电压为相位参考，即 $\alpha=0$、$\beta=-\varphi$。将电流按余弦差角公式展开，

$$
\begin{aligned}
i_L(t)&=\sqrt2 I_L\cos(\omega t-\varphi)\\
&=\sqrt2\big(I_P\cos\omega t+I_Q\sin\omega t\big),\\
I_P&=I_L\cos\varphi,\qquad I_Q=I_L\sin\varphi .
\end{aligned}
\tag{7}\label{eq:cp-projection}
$$

式 $\eqref{eq:cp-projection}$ 中的两个系数都有电流单位。$I_P$ 对应与电压同相的分量。$I_Q$ 对应比电压滞后 90° 的基函数 $\sin\omega t$，其系数可正可负。这是对同一条电流波形的数学分解。

对于引言中的设备，$I_P=8$ A、$I_Q=6$ A。余弦与正弦在整周期内乘积的平均值为零，称为正交，因此电流有效值为 $\sqrt{8^2+6^2}=10$ A。将两个系数分别乘以电压有效值，得到

$$
P_L=U_L I_P=U_L I_L\cos\varphi,\qquad
Q_L=U_L I_Q=U_L I_L\sin\varphi .
\tag{8}\label{eq:cp-Q}
$$

式 $\eqref{eq:cp-Q}$ 定义了**无功功率** $Q_L$，单位 var。这个例子中，$Q_L=220\times6=1320$ var。电流若改为超前相同角度，$I_Q$ 和 $Q_L$ 同时反号。

### 2.2 有功、无功如何出现在瞬时功率中

将分解后的电流乘以 $u_L(t)=\sqrt2 U_L\cos\omega t$，利用 $2\cos^2 x=1+\cos 2x$ 和 $2\sin x\cos x=\sin 2x$，得到

$$
p_L(t)=P_L(1+\cos 2\omega t)+Q_L\sin 2\omega t .
\tag{9}\label{eq:cp-rebuild}
$$

式 $\eqref{eq:cp-rebuild}$ 采用电压初相角为零的时间起点。第一项在整周期内的平均值为 $P_L$。第二项正、负面积相等，平均值为零。$Q_L$ 决定第二项的大小和方向。即使 $Q_L=0$，第一项仍会起伏，所以不能把所有的功率起伏都归为无功。

**只测到时域波形，能求出无功吗？** 可以。让电压波形延迟四分之一周期，$\cos(\omega t-\pi/2)=\sin\omega t$。它和电流相乘再求平均，就只留下正交分量。用同一组原始波形可写出

$$
\begin{aligned}
P_L&=\frac1T\int_0^T u_L(t)i_L(t)\,\mathrm dt,\\
Q_L&=\frac1T\int_0^T u_L(t-T/4)i_L(t)\,\mathrm dt .
\end{aligned}
\tag{10}\label{eq:cp-quarter}
$$

式 $\eqref{eq:cp-quarter}$ 第二行是正弦稳态下提取无功的计算方法。真正经过负载端口的瞬时功率仍由同一时刻的电压与电流相乘得到。

### 2.3 用一个复数同时记录有功和无功

在复平面上，把有效值作为箭头长度，把初相角作为箭头与实轴的夹角，就得到**相量**。用上划线标记复数量，$j^2=-1$。由欧拉公式，

$$
\begin{aligned}
\overline U_L&=U_L e^{j\alpha},&
u_L(t)&=\sqrt2\operatorname{Re}(\overline U_L e^{j\omega t}),\\
\overline I_L&=I_L e^{j\beta},&
i_L(t)&=\sqrt2\operatorname{Re}(\overline I_L e^{j\omega t}).
\end{aligned}
\tag{11}\label{eq:cp-phasor}
$$

将式 $\eqref{eq:cp-phasor}$ 用在当前例子，得到 $\overline U_L=220+j0$ V，$\overline I_L=8-j6$ A。负虚部表示电流箭头位于实轴下方。把 $8-j6$ 乘以 $e^{j\omega t}$ 再取实部，恰好还原为 $8\cos\omega t+6\sin\omega t$。

定义**复功率**为 $\overline S_L=P_L+jQ_L$。将式 $\eqref{eq:cp-Q}$ 合并，再次使用欧拉公式，

$$
\begin{aligned}
\overline S_L
&=U_L I_L(\cos\varphi+j\sin\varphi)\\
&=U_L e^{j\alpha} I_L e^{-j\beta}\\
&=\overline U_L\overline I_L^{\,*}.
\end{aligned}
\tag{12}\label{eq:cp-S}
$$

式 $\eqref{eq:cp-S}$ 中的星号表示取复共轭。复功率是描述稳态功率关系的复数，在给定工况下保持不变。它和电压、电流相量的用途不同，无需再乘旋转因子还原波形。要还原瞬时功率，可使用式 $\eqref{eq:cp-rebuild}$。

## 3. 为什么复功率要使用电流的共轭

### 3.1 相角相减保证计算结果与参考轴无关

普通乘积的相角是 $\alpha+\beta$，而有功和无功都取决于 $\alpha-\beta$。取电流共轭会保留长度、反转角度，使乘积的相角恰好等于电压相角减去电流相角。

仍看引言中的负载。把两个相量一起转过 30°，相对位置不变，电表的读数也不应改变。

| 参考方式 | 电压相角 | 电流相角 | 普通乘积相角 | 取电流共轭后的乘积相角 |
| --- | ---: | ---: | ---: | ---: |
| 以电压为参考 | 0° | −36.87° | −36.87° | 36.87° |
| 同时旋转 30° | 30° | −6.87° | 23.13° | 36.87° |

**能否对电压取共轭？** $\overline U_L^*\overline I_L$ 的相角为 $-\varphi$，得到 $P_L-jQ_L$。实部相同，虚部符号相反。采用负载吸收为正、感性无功为正的约定时，应对电流取共轭。

### 3.2 用线性代数看共轭的作用

令 $\overline U_L=a+jb$、$\overline I_L=c+jd$。直接展开，

$$
(a+jb)(c-jd)=(ac+bd)+j(bc-ad).
\tag{13}\label{eq:cp-dot}
$$

式 $\eqref{eq:cp-dot}$ 的实部是向量 $(a,b)$ 和 $(c,d)$ 的内积，等于两向量长度的乘积再乘夹角余弦。这和时域推导出的有功功率完全一致。

回到数值例子，$220(8+j6)=1760+j1320$ VA。如果漏掉共轭，碰巧仍能算对有功，却会把感性负载判断成容性负载。

### 3.3 交互实验一　同时观察有功、无功和瞬时功率

固定 $U_L=220$ V、$I_L=10$ A、$f=50$ Hz，改变相角差。等效负载的阻抗大小保持 $U_L/I_L=22\ \Omega$，电阻和电抗会随相角一起改变。

<iframe src="./curcuit_basics_2_ACPower.html?wave" title="电压、电流、瞬时功率和功率分解" loading="lazy" style="display:block;width:100%;height:740px;border:0"></iframe>

1. **选同相。** $P_L=2200$ W、$Q_L=0$。即使功率有波动，曲线也不会低于零轴。
2. **选电流滞后 36.87°，把游标移到 6 ms。** 此时 $u_L\approx-96.14$ V，$i_L\approx4.57$ A，$p_L\approx-440$ W。能量正在返回电源，但一周期内仍净吸收 35.2 J。
3. **改为超前 36.87°。** $P_L$ 不变，$Q_L$ 反号。观察回送能量发生在哪段时间。
4. **选滞后 90°。** $P_L=0$、$Q_L=2200$ var。正、负面积相等，电流有效值仍是 10 A。

## 4. 功率三角形与视在功率

### 4.1 两条直角边和斜边分别代表什么

在复平面上，从原点出发，先沿实轴走 $P_L$，再向上或向下走 $Q_L$。将终点与原点相连，就得到功率三角形。定义**视在功率** $S_L$ 为复功率的模。

$$
S_L=\lvert\overline S_L\rvert
=\sqrt{P_L^2+Q_L^2}=U_L I_L .
\tag{14}\label{eq:cp-triangle}
$$

| 图中的位置 | 电气量 | 单位 | 本例 |
| --- | --- | --- | ---: |
| 水平直角边 | 有功功率 $P_L$ | W | 1760 |
| 竖直方向的有符号分量 | 无功功率 $Q_L$ | var | +1320 |
| 从原点到终点的箭头 | 复功率 $\overline S_L$ | VA | $1760+j1320$ |
| 斜边长度 | 视在功率 $S_L$ | VA | 2200 |

对于吸收有功的负载，感性时竖边向上，容性时向下。竖边的长度是 $\lvert Q_L\rvert$。斜边与实轴的有向夹角为 $\varphi$。若以电压为实轴，滞后的电流箭头向下，功率箭头却向上，这正是共轭的作用。

现在可以回答开头的问题。式 $\eqref{eq:cp-triangle}$ 给出 $\lvert Q_L\rvert=\sqrt{2200^2-1760^2}=1320$ var。**440 是斜边长度和水平投影的数值之差，不能拿它当竖边。** 仅凭电压、电流和有功读数，还无法判断无功的正负，必须知道电流超前还是滞后。

### 4.2 为什么视在功率可以反映设备承载的电流

交流导线和变压器绕组都有电阻。即使负载在某些时刻把能量返还给电源，流过导线的电流仍会使导线发热。在电压有效值已知时，视在功率直接给出电流有效值。令 $R_\ell$ 为线路往返总电阻，假设没有分支，$I_\ell=I_L$。

$$
I_\ell=\frac{S_L}{U_L},\qquad
P_{\rm loss}=R_\ell I_\ell^2
=R_\ell\frac{P_L^2+Q_L^2}{U_L^2}.
\tag{15}\label{eq:cp-loss}
$$

由式 $\eqref{eq:cp-loss}$，在 220 V 下，2.2 kVA 对应 10 A。若在 110 V 下传送相同的 2.2 kVA，电流会变成 20 A。因此比较设备载流能力时，须同时看额定电压。线路发热来自电阻的有功损耗，电抗引起的额外电流会增大这部分损耗。

### 4.3 功率因数怎样影响可供出的有功功率

在本篇的正弦条件下，功率因数为 $\lambda=P_L/S_L=\cos\varphi$。假设一台单相电源输出电压 220 V，允许的最大电流为 10 A。只考虑这项电流限制，它能供出的最大视在功率为 2200 VA。

- 功率因数为 1 时，最多供出 2200 W 有功。
- 功率因数为 0.8 时，最多供出 1760 W 有功。
- 若仍想在功率因数 0.8 时取得 2200 W 有功，电流需达到 $2200/(220\times0.8)=12.5$ A，超过上限。

### 4.4 交互实验二　保持有功不变，改变线路承担的无功

在原负载旁并联一个理想无功补偿器，规定 $q>0$ 表示它向节点供应无功。负载端电压固定为 220 V，原负载仍吸收 1760 W 和 1320 var。为保持端电压不变，允许电源端电压相应调整。线路往返总电阻为 $1\ \Omega$。

以负载端电压为实轴，原负载电流为 $8-j6$ A。补偿器按吸收方向的复功率为 $-jq$，对应电流为 $jq/U_L$。在分支处应用基尔霍夫电流定律，

$$
\begin{aligned}
Q_{\rm net}&=Q_L-q,\\
\overline I_\ell&=\overline I_L+\overline I_{\rm cap}
=\frac{P_L-jQ_{\rm net}}{U_L}.
\end{aligned}
\tag{16}\label{eq:cp-comp}
$$

式 $\eqref{eq:cp-comp}$ 说明，补偿器提供了一条额外的电流通路。此时功率三角形表示线路末端整个并联组合的净需求。原负载电流仍为 10 A，线路电流可以变化。

<iframe src="./curcuit_basics_2_ACPower.html?capacity" title="无功补偿、功率三角形、线路电流与线路损耗" loading="lazy" style="display:block;width:100%;height:520px;border:0"></iframe>

| 补偿量 $q$ / var | 净无功 / var | 线路电流相量 / A | 线路损耗 / W |
| ---: | ---: | --- | ---: |
| 0 | +1320 | $8-j6$ | 100 |
| 1320 | 0 | $8+j0$ | 64 |
| 2640 | −1320 | $8+j6$ | 100 |

补偿到净无功为零时，线路电流最小。继续补偿会让无功反向，电流重新增大。这个结论用到了**固定负载端电压、单条线路**的条件。进入多节点潮流计算后，还要重新求各节点电压。

## 5. 无功功率与 RL、RC、RLC 电路

### 5.1 电感和电容怎样吸收与返还能量

先看两个理想元件。电感量用 $L$ 表示，单位 H。电容量用 $C$ 表示，单位 F。为区别负载下标 $L$，分别用 $\rm ind$ 和 $\rm cap$ 标记电感和电容。

电感满足 $u_{\rm ind}=L\,\mathrm di/\mathrm dt$，电容满足 $i_{\rm cap}=C\,\mathrm du/\mathrm dt$。两边分别乘以对应电流、电压，

$$
\begin{aligned}
p_{\rm ind}&=Li\frac{\mathrm di}{\mathrm dt}
=\frac{\mathrm d}{\mathrm dt}\left(\frac12Li^2\right),\\
p_{\rm cap}&=Cu\frac{\mathrm du}{\mathrm dt}
=\frac{\mathrm d}{\mathrm dt}\left(\frac12Cu^2\right).
\end{aligned}
\tag{17}\label{eq:cp-storage}
$$

式 $\eqref{eq:cp-storage}$ 括号内是磁场能量和电场能量，单位 J。储能增加时元件吸收功率，储能减少时元件释放功率。一周期末储能恢复原值，两个理想元件的平均有功都是零。

为什么无功符号相反？对正弦量求导会使相位前移 90°。电感的**电压**是电流的导数乘以 $L$，所以电流滞后电压 90°。电容的**电流**是电压的导数乘以 $C$，所以电流超前电压 90°。代入式 $\eqref{eq:cp-Q}$，前者 $Q_{\rm ind}>0$，后者 $Q_{\rm cap}<0$。

### 5.2 从元件参数算出复功率

在相量表示中，求导相当于乘 $j\omega$。因此电感阻抗为 $j\omega L$，电容阻抗为 $1/(j\omega C)=-j/(\omega C)$。把正数 $X_{\rm ind}=\omega L$、$X_{\rm cap}=1/(\omega C)$ 分别称为感抗和容抗的大小。未接入的元件用导线代替，相应电抗项取零。

串联时各元件电流相同，沿回路把电压相量相加，得到总阻抗 $Z_L$。用 $\overline U_L=Z_L\overline I_L$ 代入复功率公式，

$$
\begin{aligned}
Z_L&=R_L+j(X_{\rm ind}-X_{\rm cap}),\\
\overline S_L&=Z_L\overline I_L\overline I_L^*=Z_L I_L^2,\\
P_L&=R_L I_L^2,\qquad
Q_L=(X_{\rm ind}-X_{\rm cap})I_L^2 .
\end{aligned}
\tag{18}\label{eq:cp-impedance}
$$

由式 $\eqref{eq:cp-impedance}$，$R_L>0$ 时 $\tan\varphi=(X_{\rm ind}-X_{\rm cap})/R_L$。单个理想储能元件的相角为 ±90°，整个负载的相角可以连续变化。

**无功与储能之间有没有简单的数量关系？** 下面将分别计算单个理想电感和电容的最大储能。注意只有知道各元件自己的无功，才能据此计算它们的储能。端口的净无功可能掩盖内部的交换。

下面三例都在**负载端**施加 220 V、50 Hz 正弦电压，串联电阻固定为 $R_L=17.6\ \Omega$。选 $L=13.2/\omega\approx42.02$ mH、$C=1/(13.2\omega)\approx241.14$ μF。计算使用未舍入的元件参数。

### 5.3 RL 串联　电感储能，电流滞后

只接电阻与电感，$Z_L=17.6+j13.2\ \Omega$，阻抗模为 22 Ω。电流为

$$
\overline I_L=\frac{220}{17.6+j13.2}=8-j6\ \mathrm A,\qquad
\overline S_L=1760+j1320\ \mathrm{VA}.
\tag{19}\label{eq:cp-RL}
$$

式 $\eqref{eq:cp-RL}$ 正是引言中的设备。电流滞后约 36.87°。每周期电阻消耗 35.2 J，电感的磁场能量则随电流大小反复变化。最大储能发生在电流绝对值达到峰值时，

$$
W_{\rm ind,max}=\frac12 L(\sqrt2 I_L)^2
=LI_L^2=\frac{Q_{\rm ind}}{\omega}\approx4.20\ \mathrm J .
\tag{20}\label{eq:cp-magnetic}
$$

式 $\eqref{eq:cp-magnetic}$ 区分了 1320 var 和 4.20 J。前者是电感的无功功率，后者是磁场中最多存有的能量。当电感释放能量的速率超过电阻当时的发热功率时，多出的部分经过端口返回电源。实验一在 6 ms 处看到的负功率就发生在这种时刻。

### 5.4 RC 串联　电容储能，电流超前

用电容替换电感，$Z_L=17.6-j13.2\ \Omega$。阻抗模不变，电流变成 $8+j6$ A，超前约 36.87°。复功率为 $1760-j1320$ VA。有功、视在功率和电阻发热量均与 RL 例相同。

电容两端的有效值电压是 $U_{\rm cap}=I_L X_{\rm cap}=132$ V。计算电容储能时应使用这个电压，不能用整个负载的 220 V。

$$
W_{\rm cap,max}=\frac12 C(\sqrt2 U_{\rm cap})^2
=C U_{\rm cap}^2
=\frac{\lvert Q_{\rm cap}\rvert}{\omega}\approx4.20\ \mathrm J .
\tag{21}\label{eq:cp-electric}
$$

式 $\eqref{eq:cp-electric}$ 中储能始终非负。无功为负表示电流超前电压。电容也会在不同的时段交替吸收和返还能量。

### 5.5 RLC 串联　端口无功为零，内部仍有储能

把上述电感和电容同时串入回路。50 Hz 时两者的电抗大小相等，电压相量方向相反。这就是**串联谐振**。此时 $Z_L=17.6\ \Omega$，电流增至 $220/17.6=12.5$ A。

$$
\begin{aligned}
P_L&=17.6\times12.5^2=2750\ \mathrm W,\\
Q_{\rm ind}&=13.2\times12.5^2=2062.5\ \mathrm{var},\\
Q_{\rm cap}&=-13.2\times12.5^2=-2062.5\ \mathrm{var},\\
Q_L&=Q_{\rm ind}+Q_{\rm cap}=0 .
\end{aligned}
\tag{22}\label{eq:cp-resonance}
$$

式 $\eqref{eq:cp-resonance}$ 中两个元件各自两端都有 $12.5\times13.2=165$ V。电流达到峰值时，电感磁场储能最大，电容电压为零。再过四分之一周期，电流为零，电容电场储能最大。理想谐振时两者瞬时功率互为相反数，因此电源端只看到电阻的功率。

{% note warning %}
**为什么实验二无功为零时电流最小，这里却最大？** 实验二在原负载旁并联补偿，保持原负载有功和端电压不变。本例改变串联阻抗，谐振时阻抗模最小，电阻有功也从 1760 W 增至 2750 W。比较电流之前，先确认有功是否固定。
{% endnote %}

### 5.6 交互实验三　用元件和频率改变相角

<iframe src="./curcuit_basics_2_ACPower.html?circuit" title="串联 RL、RC 和 RLC 电路的元件参数与无功功率" loading="lazy" style="display:block;width:100%;height:660px;border:0"></iframe>

1. 保持 50 Hz 和初始元件参数，依次切换 RL、RC、RLC，核对前三节的电流相量和各元件无功。滑块旁括号内的倍数以初始电感量、电容量为基准。
2. 选 RLC，将频率降到 25 Hz。感抗减半为 6.6 Ω，容抗大小加倍至 26.4 Ω，总电抗为负，电流超前。
3. 将频率升到 100 Hz。感抗变为 26.4 Ω，容抗大小变为 6.6 Ω。观察电流有效值相同、相角和无功反号的两个工作点。
4. 恢复初值，在 50 Hz 下把电容调为原来的两倍。先根据 $X_{\rm cap}=1/(\omega C)$ 判断电路呈感性还是容性，再查看结果。

## 6. 小结与自测

{% note success %}
- **算能量**　对瞬时功率 $p_L(t)=u_L(t)i_L(t)$ 积分。一个周期的净能量除以周期就是有功功率。
- **算复功率**　用有效值相量相乘，电流取共轭。实部是有功，虚部是有符号的无功。
- **算电流**　已知负载端电压和功率，先由功率三角形求 $S_L$，再用 $I_L=S_L/U_L$。若还需要方向和相位，可直接用 $\overline I_L=(\overline S_L/\overline U_L)^*$。
- **看储能**　理想电感和电容可以交换能量。端口无功为零，也可能存在大小相等、符号相反的元件无功。
{% endnote %}

**自测**　某单相负载端电压为 $200\angle0^\circ$ V，吸收有功 4 kW，功率因数为 0.8，电流滞后。求负载电流相量。若线路电阻为 1 Ω 且无其他支路，线路损耗是多少？

**验算**　$S_L=4/0.8=5$ kVA，$Q_L=+\sqrt{5^2-4^2}=3$ kvar。于是 $\overline I_L=(4000-j3000)/200=20-j15$ A。电流有效值为 25 A，线损为 $1\times25^2=625$ W。若只用有功除以电压，会漏掉 15 A 的正交分量。

上一篇 [交流电的有效值](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_1_AC/) · 延伸阅读 [从恒功率负载到平衡三相](/posts/Power_Systems/Circuit_Theory/Flow_3_Models/)
