---
title: 电路基础 · 04 三相电与三相功率
date: 2026-12-21 11:45:00
categories: [电力系统, 电路理论]
tags: [电路基础, 交流电路, 相量, 三相电, 复功率]
permalink: posts/Power_Systems/Circuit_Theory/Circuit_Basics_4_ACThreePhase/
index_img: /img/index/circuit.svg
local_assets: [circuit_basics_4_ACThreePhase.html]
math: true
mermaid: true
---

> **引例**　把[上一篇](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_3_ACPower/)的单相设备复制成三台，分别接在 A、B、C 三根相线与同一根中性线之间。每台设备两端都是 220 V，都流过 10 A，功率表都读 1760 W。
>
> - A、B 两根相线之间的电压为什么接近 380 V？
> - 三根相线各流过 10 A，为什么中性线电流可以为零？
> - 每台设备都有向电源返还能量的时段，三台加起来的瞬时功率也会变负吗？

<!-- more -->

三道题都涉及相加或相减。关键在于，三条波形的峰顶到达时间不同。先对齐时间，再决定要相加的是电压、电流还是功率。

> **提纲**
> - 从三个错开 $120^\circ$ 的正弦电压出发，求相线之间的电压。
> - 沿着电流的路径，比较星形和三角形接法。
> - 分别从相量和瞬时波形计算三相功率。
> - 改变一相的负载，检查哪些结论依赖三相平衡。

{% mermaid data-compact %}
flowchart TD
    A["三相电源 · 幅值相同，相位互差 120°"] --> B["两相电压相减<br/>线电压"]
    A --> C["三个相同负载"]
    C --> D["星形 Y<br/>在中性点加电流"]
    C --> E["三角形 Δ<br/>在线端求支路电流之差"]
    B --> F["用线电压和线电流计算总功率"]
    D --> F
    E --> F
    F --> G["回到时域<br/>三相功率的起伏能否抵消？"]
{% endmermaid %}

## 1. 三相电压在时间上相差多久？

### 1.1 同一台示波器上的三条波形

用 $N$ 表示电源中性点。规定 $u_{AN}(t)$ 为 A 点电位减去 N 点电位，B、C 两相同理。取 A 相正峰顶为时间原点，三个电压依次按 A、B、C 的顺序达到正峰值，这个顺序称为**相序**。

设三相电压都是频率 $f=50\ \mathrm{Hz}$、有效值 $U_{\rm LN}=220\ \mathrm V$ 的正弦量。下标 LN 表示相线与中性点之间。一个周期 $T=20$ ms，分成三等份，每份对应 $120^\circ$，历时约 6.67 ms。

$$
\begin{aligned}
u_{AN}(t)&=\sqrt2 U_{\rm LN}\cos\omega t,\\
u_{BN}(t)&=\sqrt2 U_{\rm LN}\cos(\omega t-120^\circ),\\
u_{CN}(t)&=\sqrt2 U_{\rm LN}\cos(\omega t+120^\circ).
\end{aligned}
\tag{1}\label{eq:tp-wave}
$$

C 相比 A 相晚 $240^\circ$，在周期信号中也可以写成超前 $120^\circ$。按[第 2 篇](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_ACvector/)的约定，每条波形都可以用一支长度等于有效值的箭头表示。

| 电压 | 有效值相量 | 本周期内正峰顶的时刻 | $t=0$ 的瞬时值 |
| --- | --- | ---: | ---: |
| A 对 N | $220\angle0^\circ$ V | 0 ms | 311.13 V |
| B 对 N | $220\angle-120^\circ$ V | 6.67 ms | −155.56 V |
| C 对 N | $220\angle120^\circ$ V | 13.33 ms | −155.56 V |

### 1.2 为什么任意时刻三个电压的和都为零？

把三支箭头首尾相接，恰好围成一个等边三角形。用直角坐标验算，

$$
\begin{aligned}
\overline U_{AN}+\overline U_{BN}+\overline U_{CN}
&=U_{\rm LN}\left[1+\left(-\frac12-j\frac{\sqrt3}{2}\right)
+\left(-\frac12+j\frac{\sqrt3}{2}\right)\right]\\
&=0 .
\end{aligned}
\tag{2}\label{eq:tp-zero}
$$

三支箭头同时转过相同角度，仍然闭合。取实轴投影再乘 $\sqrt2$，便得到任意时刻都有 $u_{AN}+u_{BN}+u_{CN}=0$。这一结论用到了三相电压**同频、等幅、相位互差 120°**，这样的电源称为对称三相电源。

## 2. 为什么两个 220 V 之间约有 380 V？

### 2.1 先确定电压的两个端点，再做相量减法

A 与 B 之间的电压叫**线电压**。用同一个中性点作参考，两个电位相减时，N 点电位恰好消去。

$$
u_{AB}(t)=u_{AN}(t)-u_{BN}(t).
\tag{3}\label{eq:tp-diff}
$$

在 $t=0$ 时，A 对 N 为正，B 对 N 为负，因此 $u_{AB}(0)\approx466.69$ V。这个数只对应一个时刻。要算电压表的有效值，按以下三步做。

1. **相减。** 在复平面上，从 B 相箭头的端点指向 A 相箭头的端点，就是 $\overline U_{AB}$。

   $$
   \begin{aligned}
   \overline U_{AB}
   &=\overline U_{AN}-\overline U_{BN}\\
   &=U_{\rm LN}\left(\frac32+j\frac{\sqrt3}{2}\right).
   \end{aligned}
   \tag{4}\label{eq:tp-rect}
   $$

2. **求模。** 用两个坐标求长度，得到三组线电压共有的有效值 $U_{\rm LL}$。

   $$
   U_{\rm LL}=U_{\rm LN}\sqrt{\left(\frac32\right)^2+
   \left(\frac{\sqrt3}{2}\right)^2}=\sqrt3 U_{\rm LN}.
   \tag{5}\label{eq:tp-ll}
   $$

3. **求角。** 虚部与实部之比为 $1/\sqrt3$，两个坐标都为正，所以 $\overline U_{AB}$ 比 $\overline U_{AN}$ 超前 $30^\circ$。同理，BC、CA 的相角依次为 $-90^\circ$ 和 $150^\circ$。

代入 220 V，得到 $220\sqrt3\approx381.05$ V，通常近似说成 380 V。反过来，若题目给定线电压恰为 380 V，则相对中性点的电压为 $380/\sqrt3\approx219.39$ V。计算时应从同一个已知量出发。

### 2.2 交互实验一　线电压过零时，两相各是多少伏？

**实验目的**　把相量差、瞬时电压差和电压表读数放在一起比较。图中箭头已乘上共同旋转因子，箭头长度仍按有效值绘制。

<iframe src="./circuit_basics_4_ACThreePhase.html?wave" title="三相旋转箭头、AB 电压差和瞬时电压曲线" loading="lazy" style="display:block;width:100%;height:590px;border:0"></iframe>

1. **选 0°。** 核对表中的三个瞬时值。AB 线电压此刻约为 466.69 V，电压表仍读 381.05 V。
2. **选 60°。** A、B 两相对 N 的瞬时值都约为 155.56 V。连接两个箭头端点的线段与实轴垂直，所以 $u_{AB}=0$。
3. **交换 B、C。** 相序变为 ACB。AB 线电压的有效值保持不变，但相对 A 相由超前 30° 变为滞后 30°。再选 60°，观察原先的过零点发生了什么变化。

## 3. 星形和三角形接法有什么区别？

下面恢复 ABC 相序，忽略导线压降。把一台设备看作一条负载支路。**线电流** $I_{\rm line}$ 是相线中的电流有效值，**相电流** $I_{\rm ph}$ 是一条负载支路的电流有效值。以下用 $U_{\rm ph}$ 表示负载支路两端的电压有效值，先看支路接在哪两个点之间。

### 3.1 星形接法　为什么中性线电流为零？

三条支路的一端分别接 A、B、C，另一端都接到公共点 $n$，形成字母 Y。用理想中性线连接 $n$ 和 $N$。各相线进入对应支路前都没有分流，因此

$$
U_{\rm ph}=U_{\rm LN}=\frac{U_{\rm LL}}{\sqrt3},
\qquad I_{\rm line}=I_{\rm ph}.
\tag{6}\label{eq:tp-y}
$$

引例中三台设备的阻抗相同，各相电流都滞后本相电压约 $36.87^\circ$。把 A 相电流相量 $(8-j6)$ A 分别旋转 $-120^\circ$ 和 $120^\circ$，便得到 B、C 两相电流。它们也构成闭合三角形。

规定相线电流流向负载，中性线电流从 $n$ 流回 $N$。由基尔霍夫电流定律，

$$
\overline I_N=\overline I_A+\overline I_B+\overline I_C=0.
\tag{7}\label{eq:tp-neutral}
$$

在任一时刻，一些相线流入公共点的电流恰好经其他相线流出。比如 A 相电流达到正峰值时，B、C 相电流各为负半峰值。三根相线仍各有 10 A 的有效值。

### 3.2 三角形接法　为什么线电流比支路电流大？

让三条支路分别跨接 AB、BC、CA，首尾相连形成 $\Delta$。每条支路直接承受线电压。在 A 点规定支路电流由 A 流向 B、由 C 流向 A，则 $\overline I_A=\overline I_{AB}-\overline I_{CA}$。

平衡时两支路电流等长，CA 支路相量比 AB 支路超前 120°。把 $\overline I_{AB}$ 提出来，

$$
\begin{aligned}
\overline I_A&=\overline I_{AB}(1-e^{j120^\circ})\\
&=\sqrt3\,e^{-j30^\circ}\overline I_{AB}.
\end{aligned}
\tag{8}\label{eq:tp-delta}
$$

这次做减法的是两支电流相量。A 线电流比 AB 支路电流滞后 30°，有效值为支路电流的 $\sqrt3$ 倍。

| 平衡接法 | 每条支路的电压 | 每根相线的电流 | $\sqrt3$ 出现在哪里 |
| --- | --- | --- | --- |
| 星形 Y | $U_{\rm LL}/\sqrt3$ | $I_{\rm ph}$ | 两个相对 N 的电压相减 |
| 三角形 $\Delta$ | $U_{\rm LL}$ | $\sqrt3 I_{\rm ph}$ | 两个支路电流相减 |

**同一组阻抗换接法，电流会相同吗？** 以三只理想线性阻抗 $Z=17.6+j13.2\ \Omega$ 为例，模长为 22 Ω。保持电源线电压 $220\sqrt3$ V 不变，星形时线电流为 10 A。改成三角形，支路电流先增至 $10\sqrt3$ A，线电流再乘 $\sqrt3$，达到 30 A。这是固定阻抗下的理论比较，实际设备的绕组电压和额定接法需要单独核对。

## 4. 三相总功率为什么有时乘 3，有时乘 √3？

### 4.1 从一条支路的复功率算起

按第 3 篇的定义，A 相的复功率为 $\overline U_{AN}\overline I_A^*$。在平衡星形负载中，B 相电压和电流相量都比 A 相多转了 $-120^\circ$。取电流共轭后，两个旋转因子相消。

$$
\begin{aligned}
\overline S_B
&=(\overline U_{AN}e^{-j120^\circ})
(\overline I_Ae^{-j120^\circ})^*\\
&=\overline U_{AN}\overline I_A^*=\overline S_A .
\end{aligned}
\tag{9}\label{eq:tp-phase-power}
$$

C 相同理。平衡三角形的三条支路也有相同的复功率。令 $\varphi$ 为**同一条支路**上电压相角减去电流相角，则

$$
\overline S_{3\phi}=3U_{\rm ph} I_{\rm ph}
(\cos\varphi+j\sin\varphi).
\tag{10}\label{eq:tp-complex}
$$

引例每相为 $220(8+j6)=1760+j1320$ VA，三相合计 $5280+j3960$ VA，视在功率为 6600 VA。

### 4.2 换成容易测量的线电压和线电流

从 $S_{3\phi}=3U_{\rm ph}I_{\rm ph}$ 出发，用第 3 节的表格分别代入。

$$
\begin{aligned}
\mathrm Y:\quad S_{3\phi}&=3\frac{U_{\rm LL}}{\sqrt3}I_{\rm line},\\
\Delta:\quad S_{3\phi}&=3U_{\rm LL}\frac{I_{\rm line}}{\sqrt3}.
\end{aligned}
\tag{11}\label{eq:tp-two}
$$

两条路径都得到 $3/\sqrt3=\sqrt3$。因此对平衡三相负载，

$$
\begin{aligned}
S_{3\phi}&=\sqrt3 U_{\rm LL}I_{\rm line},\\
P_{3\phi}&=\sqrt3 U_{\rm LL}I_{\rm line}\cos\varphi,\\
Q_{3\phi}&=\sqrt3 U_{\rm LL}I_{\rm line}\sin\varphi .
\end{aligned}
\tag{12}\label{eq:tp-total}
$$

代入引例，$\sqrt3\times220\sqrt3\times10\times0.8=5280$ W，与三个功率表读数之和相同。

{% note warning %}
**留意 30°。** 式 $\eqref{eq:tp-total}$ 中的线电压和线电流都是有效值。引例的 $\varphi$ 为 $36.87^\circ$，而 $\overline U_{AB}$ 与 $\overline I_A$ 的夹角为 $66.87^\circ$。若用相量算复功率，星形接法可以直接用 $3\overline U_{AN}\overline I_A^*$，避免多带入 30°。
{% endnote %}

## 5. 为什么三个起伏的功率加起来是常数？

### 5.1 每相都有一个倍频项

回到引例的星形负载。设三相电压初相角 $\theta_k$ 分别为 $0^\circ,-120^\circ,120^\circ$。把第 3 篇的瞬时功率公式应用到第 $k$ 相，

$$
p_k(t)=U_{\rm ph}I_{\rm ph}
[\cos\varphi+\cos(2\omega t+2\theta_k-\varphi)] .
\tag{13}\label{eq:tp-instant}
$$

第一项每相都是 1760 W。第二项每相都以 100 Hz 起伏，相角依次多了 $0^\circ,-240^\circ,240^\circ$，折回一圈后仍互差 120°。由式 $\eqref{eq:tp-zero}$ 的相同道理，三项在**每一时刻**相消。

$$
p_A(t)+p_B(t)+p_C(t)=3U_{\rm ph}I_{\rm ph}\cos\varphi=5280\ \mathrm W .
\tag{14}\label{eq:tp-constant}
$$

所以一相暂时向外送出能量时，另外两相合计吸收的功率会相应增加。三相总瞬时功率恒定，负载仍然吸收 3960 var 的无功。两者可以同时成立。

### 5.2 交互实验二　把 B 相负载减半会怎样？

**实验目的**　同时检验中性线电流和总功率。保持理想中性线接通，三相端电压不变。只改变 B 相电流的大小，保持各相功率因数为 0.8 且电流滞后。图中 B 相比例为 0 时表示该支路断开。

<iframe src="./circuit_basics_4_ACThreePhase.html?power" title="平衡与不平衡星形负载的分相功率、总功率和中性线电流" loading="lazy" style="display:block;width:100%;height:570px;border:0"></iframe>

1. **三相平衡。** 把游标移到 6 ms。A 相瞬时功率约为 −440 W，检查三相总和是否仍为 5280 W。
2. **B 相减半。** 原先闭合的电流三角形少了半支 B 相电流，中性线电流有效值变为 5 A。平均功率为 $1760\times2.5=4400$ W，未被抵消的倍频项幅值为 $2200/2=1100$ W，总瞬时功率在 3300 W 与 5500 W 之间变化。
3. **B 相断开。** 中性线电流有效值为 10 A。此时三相电压仍然对称，负载已不平衡。应逐相计算功率再相加。

若中性线也断开，不平衡负载的公共点电位可能改变，三条支路的电压需要重新求解。上面的实验只对应中性点电位固定的情况。

## 6. 小结与自测

{% note success %}
- **看端点。** 相线对中性点与两根相线之间是两种不同的电压。
- **看接法。** 星形的线电流等于支路电流，三角形的线电压等于支路电压。
- **看平衡条件。** 三条相同支路接到对称电源时，可以只算一相，再把功率乘 3。若使用线电压和线电流，系数变为 $\sqrt3$。
{% endnote %}

**自测**　某平衡三相负载的线电压为 400 V，三相总有功为 8 kW、总无功为 6 kvar。求线电流有效值。若每根相线的电阻为 $0.16\ \Omega$，三根相线合计损耗多少？

**验算**　先求 $S_{3\phi}=\sqrt{8^2+6^2}=10$ kVA，再求 $I_{\rm line}=10\,000/(\sqrt3\times400)\approx14.43$ A。每根线都发热，三相合计损耗为 $3I_{\rm line}^2\times0.16=100$ W。下一篇将用同一组数据再算一次，看看怎样让公式里的 3 和 $\sqrt3$ 自动消去。

上一篇 [交流电的复功率](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_3_ACPower/) · 下一篇 [标幺值与基准换算](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_5_ACpu/) · 延伸阅读 [三相功率例题](/posts/Power_Systems/Power_System_Analysis/Power_1_Current/)
