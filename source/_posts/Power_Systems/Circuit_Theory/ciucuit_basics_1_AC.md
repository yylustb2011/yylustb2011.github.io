---
title: 电路基础 · 01 交流电的有效值，220 V 和 311 V 是什么关系？
date: 2026-12-21 11:20:00
categories: [电力系统, 电路理论]
tags: [电路基础, 交流电路, 有效值]
permalink: posts/Power_Systems/Circuit_Theory/Circuit_Basics_1_AC/
index_img: /img/index/circuit.svg
local_assets: [ciucuit_basics_1_AC.html]
math: true
mermaid: true
---

> **引言**　把一个 100 Ω 的电阻接到 50 Hz 的正弦交流电源上。一个周期内，
> - 电压平均值为 0 V：用平均电压计算，会误以为电阻不发热。
> - 电压表的有效值读数为 220 V：用峰值计算，又会把平均功率算成实际值的两倍。
> - 示波器上的峰值约为 311 V。
> 要算电阻每秒产生多少热量，该用哪个数？

<!-- more -->

> 以后计算输电线路的电阻损耗，也要回答同一个问题。
> 本文
> - 先从**交流电的时域表达**读出每一时刻的电压，再看电压反向时电阻为什么仍在发热。
> - 把一个周期的发热量与直流作比较，就能得到**有效值的物理意义**。
> - 接着把正弦波代入定义，推导峰值与有效值之间的 $\sqrt2$ 倍关系。
> - 最后换成方波和三角波，检验这个换算关系能否沿用。

{% mermaid data-compact %}
flowchart TD
    A["时域波形<br/>每一刻的电压是多少？"] --> B["电阻发热<br/>电压平方决定瞬时功率"]
    B --> C["有效值<br/>平方 → 求平均 → 开平方"]
    C --> D["正弦波<br/>峰值除以 √2"]
    C --> E["方波与三角波<br/>按各自的波形求均方根"]
    D --> F["用有效值计算平均发热功率"]
    E --> F
{% endmermaid %}

## 1. 交流电的时域表达

想象在示波器上看一条曲线：
- 横轴是时间 $t$，纵轴是负载两端的瞬时电压 $u_L(t)$。
- 固定正方向后，负值表示此时两端的电位高低与参考方向相反。

用余弦写正弦量，便于让第一个采样点落在峰顶。

$$
u_L(t)=U_{L,m}\cos(\omega t+\varphi_0),\qquad
\omega=2\pi f,\qquad T=\frac1f .
\tag{1}\label{eq:ac-wave}
$$

| 符号 | 含义 | 在波形上怎样读 |
| --- | --- | --- |
| $U_{L,m}$ | 电压峰值，单位 V | 从零线到最高点的高度 |
| $T$ | 周期，单位 s | 相邻两个峰顶的时间间隔 |
| $f$ | 频率，单位 Hz | 每秒重复的周期数 |
| $\omega$ | 角频率，单位 rad/s | 每秒相位增加的弧度数 |
| $\varphi_0$ | 初相角 | 决定 $t=0$ 时波形从哪里开始 |

式 $\eqref{eq:ac-wave}$ 中，
- $f=50$ Hz，进一步得到 $T=0.02$ s $= 20$ ms，$\omega=100\pi$ rad/s， 
- 相角 $\varphi_0=0$。
- 峰值 $U_{L,m}=220\sqrt2$ V，第 3 节再推导 $U_{L,m}$ 中 $\sqrt2$ 的来历。

| $t$ / ms | 0 | 5 | 10 | 15 | 20 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 相位 | 0° | 90° | 180° | 270° | 360° |
| $u_L(t)$ / V | 311.13 | 0 | −311.13 | 0 | 311.13 |

**平均电压零：** 后半周期的波形恰好是前半周期的相反数，即 

$$u_L(t+T/2)=-u_L(t)$$

把曲线与零轴之间的面积按正负号相加，再除以时间，有

$$
U_{L,\mathrm{avg}}=\frac1T\int_0^T u_L(t)\,\mathrm dt=0 .
\tag{2}\label{eq:ac-avg}
$$

式 $\eqref{eq:ac-avg}$ 说明这条波形的**直流分量**为零。表中的 0 ms 和 20 ms 是同一周期位置。若用等间隔采样点近似求平均，只取前四点，避免重复计入峰顶。

若接上电阻，前半周产生的热量会在后半周被抵消吗？

## 2. 有效值的物理意义：交流的支流等效

### 2.1 电压反向时，电阻仍在发热

取一个阻值恒定的纯电阻 $R_L=100\ \Omega$。规定电流正方向从电压参考正端流入。由欧姆定律和瞬时功率的定义，

$$
i_L(t)=\frac{u_L(t)}{R_L},\qquad
p_L(t)=u_L(t)i_L(t)=\frac{u_L^2(t)}{R_L}=R_Li_L^2(t).
\tag{3}\label{eq:ac-power}
$$

- 在 $t=0$ 时，电压约为 $+311.13$ V，电流约为 $+3.1113$ A。
- 在 $t=10$ ms 时，两者同时反号。代入式 $\eqref{eq:ac-power}$，这两个时刻的功率都是 968 W。

**电流方向变了，电阻仍然吸收能量**。

### 2.2 找一个发热效果相同的直流电压

- 让这只电阻先接交流电压 $u_L(t)$，再接恒定的直流电压 $U_L$，两次通电时间都取一个周期 $T$，对时间积分可得

$$
E_{\rm AC}=\int_{t_0}^{t_0+T}\frac{u_L^2(t)}{R_L}\,\mathrm dt,\qquad
E_{\rm DC}=\frac{U_L^2}{R_L}T .
\tag{4}\label{eq:ac-energy}
$$

- 令式 $\eqref{eq:ac-energy}$ 中的两份能量相等，约去相同的电阻因子，再除以 $T$，取非负平方根，就得到**电压有效值**。

$$
\begin{aligned}
U_L&=\sqrt{\frac1T\int_{t_0}^{t_0+T}u_L^2(t)\,\mathrm dt},
\end{aligned}
\tag{5a}\label{eq:ac-rms}
$$

- 同样，从 $R_Li_L^2(t)$ 出发可得**电流有效值**。

$$
\begin{aligned}
I_L&=\sqrt{\frac1T\int_{t_0}^{t_0+T}i_L^2(t)\,\mathrm dt}.
\end{aligned}
\tag{5b}\label{eq:ac-rms-i}
$$

  式 $\eqref{eq:ac-rms}$ 也称为**均方根**（Root Mean Square，RMS）。对周期信号，$t_0$ 可以任选，只要覆盖一个完整周期或整数个周期。

以电压为例，**有效值** 按下面的顺序计算。

1. **平方。** 由 $u_L(t)$ 得到 $u_L^2(t)$，单位变成 $\mathrm V^2$。正负半周都会贡献热量。
2. **求平均。** 对平方曲线积分，再除以周期，得到均方值。它等于一条与原曲线在一个周期内面积相同的水平线的高度。
3. **开平方。** 单位回到 V，得到能产生相同热量的直流电压大小。

{% note info %}
**三个不同的数**　

- $u_L(t)$ 回答某一时刻电压是多少，
- $U_{L,m}$ 回答最高能达到多少，
- $U_L$ 回答接在同一电阻上相当于多少伏直流。下文大写 $U_L$、$I_L$ 均表示有效值。
{% endnote %}

## 3. 正弦波有效值的推导

### 3.1 平方后出现一个常数项和一个两倍频项

把交流电压 $u_L(t)$ 的时域表达 $\eqref{eq:ac-wave}$ 代入交流电压的有效值定义 $\eqref{eq:ac-rms}$ 中：
- 利用 $\cos^2 x=(1+\cos 2x)/2$，可得 $u_L(t)$ 的平方

  $$
    u_L^2(t)=\frac{U_{L,m}^2}{2}
    +\frac{U_{L,m}^2}{2}\cos(2\omega t+2\varphi_0).
    \tag{6}\label{eq:ac-square}
  $$

  式 $\eqref{eq:ac-square}$ 中：第一项是一条水平线，第二项在 $u_L^2(t)$ 走完一个周期时恰好走完两个周期。注意到 $\cos(2\omega t+2\varphi_0)$ 在水平线上方和下方的面积相等：

  $$
    \begin{aligned}
    \frac1T\int_0^T\cos(2\omega t+2\varphi_0)\,\mathrm dt
    &=\frac{\sin(2\omega T+2\varphi_0)-\sin(2\varphi_0)}{2\omega T}\\
    &=0 .
    \end{aligned}
    \tag{7}\label{eq:ac-double}
  $$

因为 $\omega T=2\pi$，式 $\eqref{eq:ac-double}$ 分子中两个角相差 $4\pi$。因此均方值只剩下常数项。对正弦电流也可作相同推导。

$$
U_L^2=\frac{U_{L,m}^2}{2},\qquad
U_L=\frac{U_{L,m}}{\sqrt2},\qquad
I_L=\frac{I_{L,m}}{\sqrt2}.
\tag{8}\label{eq:ac-sine}
$$

**先平方再平均，得到的是峰值平方的一半。最后还要开平方，才会出现 $\sqrt2$。** 初相角只会平移波形。峰值不变时，改变频率会改变周期，但不会改变一个完整周期内的均方根。

### 3.2 交互实验一　从波形读出 220 V

<iframe src="./ciucuit_basics_1_AC.html?sine" title="正弦波的瞬时值、平方曲线和均方根" loading="lazy" style="display:block;width:100%;height:650px;border:0"></iframe>

- **移动时间游标。** 依次选 0、5、10 ms。比较前后两个峰顶，电压正负相反，平方值相同。下图虚线是均方值，单位为 $\mathrm V^2$。
- **把峰值改成 220 V。** 此时有效值只有约 155.56 V。要得到 220 V 有效值，按式 $\eqref{eq:ac-sine}$ 反算，峰值应为 $220\sqrt2\approx311.13$ V。
- **恢复初值，再改变初相角和频率。** 将初相角调至 90°，观察起点。将频率从 50 Hz 调到 100 Hz，观察横轴终点由 20 ms 变为 10 ms。两次操作都不改变有效值。

**用四个点手算一次。** 初始状态下，取 0、5、10、15 ms 四个时刻，电压平方依次为 96 800、0、96 800、0，单位为 $\mathrm V^2$。均值为 $48\,400\ \mathrm V^2$，开平方得到 220 V。这组等间隔采样点恰好能算准本例。对一般波形，需要足够密的采样，尤其要留意持续时间很短的尖峰。

### 3.3 用发热量验算

回到 $R_L=100\ \Omega$。当 $U_L=220$ V、$f=50$ Hz 时，

$$
\begin{aligned}
I_L=&\frac{220}{100}=2.2\ \mathrm A,\\
P_L=&\frac{220^2}{100}=484\ \mathrm W,\\
E_T=&P_LT=9.68\ \mathrm J .
\end{aligned}
\tag{9}\label{eq:ac-check}
$$

式 $\eqref{eq:ac-check}$ 中
- $P_L=484 W$ 是平均功率。瞬时功率在 0 与 968 W 之间变化，每 10 ms 重复一次。
- 若改接 220 V 直流，功率恒为 484 W，20 ms 内同样发热 9.68 J。
- 若交流频率加倍而有效值不变，平均功率仍为 484 W，每周期能量则减半。

## 4. 非正弦波的有效值

### 4.1 方波与三角波的手算

换一个容易心算的例子。取峰值 12 V，电阻 $R_L=6\ \Omega$，比较三个关于零轴对称的周期电压。

**双极性方波。** 正、负半周期分别取 $+12$ V、$-12$ V。平方后始终为 $144\ \mathrm V^2$，所以有效值为 12 V。

**三角波。** 从过零点开始，电压在四分之一周期内从 0 匀速升到 $U_{L,m}$，即 $u_L(t)=4U_{L,m}t/T$。四段平方曲线的面积相同，只需算第一段。

$$
U_L^2=\frac4T\int_0^{T/4}\left(\frac{4U_{L,m}}{T}t\right)^2\,\mathrm dt
=\frac{U_{L,m}^2}{3}.
\tag{10}\label{eq:ac-triangle}
$$

将式 $\eqref{eq:ac-triangle}$ 与正弦波、方波对照，用 $P_L=U_L^2/R_L$ 核算发热功率。

| 波形 | 有效值与峰值的关系 | 峰值 12 V 时的有效值 | 平均功率 |
| --- | --- | ---: | ---: |
| 正弦波 | $U_{L,m}/\sqrt2$ | 8.49 V | 12 W |
| 双极性方波 | $U_{L,m}$ | 12 V | 24 W |
| 对称三角波 | $U_{L,m}/\sqrt3$ | 6.93 V | 8 W |

### 4.2 交互实验二　同峰值与同有效值

<iframe src="./ciucuit_basics_1_AC.html?compare" title="三种波形在同峰值或同有效值下的电阻发热对比" loading="lazy" style="display:block;width:100%;height:570px;border:0"></iframe>

1. 选择**相同峰值**，保持 12 V。方波几乎始终处在最大绝对值，三角波只在顶点达到峰值。观察三条功率曲线下方的面积。
2. 切换到**相同有效值**，保持 12 V。此时三个电阻的平均功率都是 24 W。三角波需要的峰值最高，约为 $12\sqrt3=20.78$ V。
3. 将电压设定减半，电阻不变。用图中的功率读数验证平均功率降至原来的四分之一。

{% note success %}
**本节小结**

- 周期信号的有效值按时域均方根计算。对不含直流分量的正弦波，可直接用峰值除以 $\sqrt2$。换成其他波形时，需要重新确定换算关系。
- 对给定的纯电阻，有效值决定平均发热功率，峰值描述瞬时电压能达到的最大绝对值。
- 含电感、电容的交流负载也能分别计算电压和电流有效值。求平均有功功率时，要回到 $p_L(t)=u_L(t)i_L(t)$ 求平均，还需要考虑两条波形的相对位置。
{% endnote %}

**自测**　某正弦电流峰值为 10 A，流过 $2\ \Omega$ 的线路电阻。平均线损是 200 W 还是 100 W？电流有效值为 $10/\sqrt2$ A，故平均线损为 100 W。200 W 是瞬时功率的最大值。

下一篇 [交流电的复功率](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_ACPower/) · 延伸阅读 [从交流波形到相量](/posts/Power_Systems/Circuit_Theory/Flow_1_Phasors/) · [复功率与功率三角形](/posts/Power_Systems/Circuit_Theory/Flow_2_Rlc/)
