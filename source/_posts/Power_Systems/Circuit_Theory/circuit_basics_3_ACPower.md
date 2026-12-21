---
title: 电路基础 · 03 交流电的复功率
date: 2026-12-21 11:35:00
categories: [电力系统, 电路理论]
tags: [电路基础, 交流电路, 相量, 复功率, 功率三角形, 无功功率]
permalink: posts/Power_Systems/Circuit_Theory/Circuit_Basics_3_ACPower/
index_img: /img/index/circuit.svg
local_assets: [circuit_basics_3_ACPower.html]
local_images: [circuit_basics_3_ACPower_fig_1.svg]
math: true
mermaid: true
---

> **引例（Motivating Example）**　把三块表接到同一台单相设备的输入端。
>
> - 电压表读 **220 V**，电流表读 **10 A**。
> - 功率表读 **1760 W**。让设备稳定运行 1 s，净输入的电能是 1760 J。
>
> 明明 $220\times10=2200$，功率表为什么只读 1760 W？两数相差 440，能据此说设备吸收了 440 var 的无功功率吗？

<!-- more -->

[第 1 篇](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_1_AC/)用一个电阻说明了有效值的意义。若这台设备也是纯电阻，220 V 和 10 A 确实对应 2200 W。要找出这次差在哪里，我们还需要[第 2 篇](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_ACvector/)保留下来的另一条信息，即电压和电流的**相位差**。

**先看电路。** 示波器显示，引例中的电流滞后于电压。我们用电阻 $R_L$ 和电感 $L$ 串联的等效电路复现这一工况，第 5.3 节再从读数反推图中的元件参数。图中 $u_L(t)$ 是**整个负载两端的电压**，电流参考方向仍从负载的电压正端流入。

<img src="./circuit_basics_3_ACPower_fig_1.svg" alt="正弦交流电源与 17.6 Ω 电阻、约 42.02 mH 电感串联，电流比负载端电压滞后约 36.87 度" style="display:block;width:100%;max-width:580px;height:auto;margin:1rem auto">

**图 1　串联 RL 负载，电流滞后于端电压。** 和第 1 篇一样，蓝色实线和橙色虚线分别表示电压、电流除以各自峰值后的波形。这一次，电压达到正峰值后，电流还要经过约 2.05 ms 才达到正峰值。

为什么会错开？电阻两端的电压 $u_R(t)=R_L i_L(t)$ 仍与电流同相，电感两端的电压 $u_{\rm ind}(t)=L\,\mathrm di_L(t)/\mathrm dt$ 则取决于电流变化的快慢。两者相加得到负载端电压 $u_L(t)=u_R(t)+u_{\rm ind}(t)$。正弦稳态下，电感电压超前电流 90°，所以本例的端电压也超前电流，角度介于 0° 和 90° 之间。

换成串联 RC 负载，电流会超前端电压。若电感和电容的电抗恰好抵消，端电压与电流也可以重新同相。第 5 节将用这三种电路作对比。

> **提纲**
>
> - **瞬时功率**　从示波器上选两个时刻，判断能量往哪边流。
> - **有功功率**　计算一个周期内净吸收的能量，核对功率表的 1760 W。
> - **无功功率**　把 10 A 电流分解到两个互相垂直的方向，找出 8 A 和 6 A 各自的作用。
> - **复功率与视在功率**　把两个分量画成三角形，解释 2200 和 440 的含义。
> - **负载内部**　用电阻、电感、电容搭出具有相同读数的电路，追踪能量的去向。
> - **输电线路**　保持设备正常工作，看看能否让供电线路少发热。

{% mermaid data-compact %}
flowchart TD
    A["电压与电流波形"] --> B["同一时刻相乘<br/>瞬时功率有正也有负"]
    B --> C["积分，再除以周期<br/>有功 P"]
    A --> D["沿电压方向和正交方向分解电流"]
    D --> E["同相分量 × 电压有效值"]
    E --> C
    D --> F["正交分量 × 电压有效值<br/>无功 Q"]
    C --> G["复功率 P + jQ<br/>模长为视在功率 S"]
    F --> G
    G --> H["负载内部<br/>哪些元件储能？"]
    H --> I["供电线路<br/>怎样降低线损？"]
{% endmermaid %}

## 1. 瞬时功率：电压反向时，能量一定会返回电源吗？

### 1.1 先把电压和电流画在同一条时间轴上

沿用第 2 篇末尾的例子。除了三块表的读数，示波器还告诉我们，**电流的正峰顶比电压的正峰顶晚约 2.05 ms**。在 50 Hz 下，一个周期是 20 ms。记两个峰顶的时间差为 $\Delta t$，它占一个周期的比例就是相位差占一整圈的比例，即 $\varphi=360^\circ\Delta t/T$。由未舍入的时间差算得 $\varphi\approx36.87^\circ$。

本文讨论单相、同频、正弦稳态。沿用第 1 篇的记号，下标 $L$ 表示负载端，上标 $\rm eff$ 表示有效值。选电压达到正峰值的时刻为 $t=0$，取 $\omega=2\pi f=100\pi\ \mathrm{rad/s}$，则

$$
\begin{aligned}
u_L(t)&=\sqrt2 U_L^{\rm eff}\cos\omega t,\\
i_L(t)&=\sqrt2 I_L^{\rm eff}\cos(\omega t-\varphi).
\end{aligned}
\tag{1}\label{eq:cp-waves}
$$

| 符号 | 含义 | 引例中的值 |
| --- | --- | --- |
| $U_L^{\rm eff}$、$I_L^{\rm eff}$ | 负载端电压有效值、电流有效值 | 220 V、10 A |
| $T$ | 两个相邻正峰顶之间的时间 | 20 ms |
| $\varphi$ | 电压初相角减去电流初相角 | 约 $+36.87^\circ$ |

电流滞后时 $\varphi>0$，超前时 $\varphi<0$。本文讨论吸收有功或仅交换无功的无源负载，取 $-90^\circ\le\varphi\le90^\circ$。本例按 $\cos\varphi=0.8$、$\sin\varphi=0.6$ 计算。

### 1.2 同样是负电压，为什么功率有正有负？

规定电流的参考方向从负载电压的参考正端流入，称为**关联参考方向**。每一瞬间，单位电荷转移的能量乘以单位时间流过的电荷量，就是负载的瞬时功率。

$$
p_L(t)=u_L(t)i_L(t).
\tag{2}\label{eq:cp-instant}
$$

用式 $\eqref{eq:cp-waves}$ 求出同一时刻的电压和电流，先相乘，再分别对表中各列取近似值。

| $t$ / ms | $u_L(t)$ / V | $i_L(t)$ / A | $p_L(t)$ / W | 能量流向 |
| ---: | ---: | ---: | ---: | --- |
| 0 | 311.13 | 11.31 | 3520 | 流入负载 |
| 5 | 0 | 8.49 | 0 | 此刻没有传递 |
| 6 | −96.14 | 4.57 | −440 | 返回电源 |
| 10 | −311.13 | −11.31 | 3520 | 流入负载 |

比较 6 ms 和 10 ms。两次电压都为负。6 ms 时电流尚未反向，电压、电流异号，负载向外送出能量。到 10 ms 时电流也反向了，两者同号，负载重新吸收能量。

第 1 篇的纯电阻满足 $i_L(t)=u_L(t)/R_L$，两个量总是同时反向，因而 $p_L(t)=u_L^2(t)/R_L\ge0$。现在功率曲线有一部分落到零轴下方。**要知道一个周期里负载到底留下多少能量，就得把送回去的那部分扣掉。**

## 2. 有功功率：功率表为什么读 1760 W？

### 2.1 从功率曲线的面积算平均功率

沿用第 1 篇计算有效值时的面积法。这次我们要平均的是瞬时功率，曲线在零轴下方的面积要带负号。

1. **相乘。** 同一时刻的电压与电流相乘，得到 $p_L(t)$，单位 W。若先分别求平均，两个正弦量的平均值都是零，就丢掉了它们的相对位置。
2. **积分。** 把每一小段时间内的能量 $p_L(t)\,\mathrm dt$ 相加，得到一周期净吸收的电能 $E_T$，单位 J。
3. **除以周期。** 把净能量均摊到时间 $T$ 上，得到平均功率。这个量称为**有功功率**，下文简记为 $P_L$。

$$
E_T=\int_0^T p_L(t)\,\mathrm dt,\qquad
P_L=P_L^{avg}=\frac{E_T}{T}.
\tag{3}\label{eq:cp-energy}
$$

{% mermaid data-compact %}
flowchart LR
    A["同一时刻相乘<br/>瞬时功率 W"] --> B["带符号积分<br/>净能量 J"]
    B --> C["除以周期<br/>有功功率 W"]
{% endmermaid %}

第 1 篇对电压平方求平均，结果的单位为 $\mathrm V^2$，还要开平方才能回到 V。这里 $E_T/T$ 的单位已经是 $\mathrm{J/s}=\mathrm W$，计算到这一步就结束了。

### 2.2 相位差怎样进入平均功率公式？

1. **相乘，分出常数项和倍频项。** 将式 $\eqref{eq:cp-waves}$ 代入式 $\eqref{eq:cp-instant}$，用积化和差公式 $2\cos A\cos B=\cos(A-B)+\cos(A+B)$ 展开。

   $$
   \begin{aligned}
   p_L(t)&=2U_L^{\rm eff} I_L^{\rm eff}\cos\omega t\cos(\omega t-\varphi)\\
   &=U_L^{\rm eff} I_L^{\rm eff}\cos\varphi+U_L^{\rm eff} I_L^{\rm eff}\cos(2\omega t-\varphi).
   \end{aligned}
   \tag{4}\label{eq:cp-product}
   $$

   两个角相减时，随时间变化的部分抵消，只留下相角差。两个角相加时，频率加倍，得到 100 Hz 的振荡。

2. **积分，求出净能量。** 在原信号的一个周期内，倍频项走完两个周期。由 $\omega T=2\pi$ 可得

   $$
   \begin{aligned}
   \int_0^T\cos(2\omega t-\varphi)\,\mathrm dt
   &=\frac{\sin(4\pi-\varphi)-\sin(-\varphi)}{2\omega}=0,\\
   E_T&=U_L^{\rm eff} I_L^{\rm eff}\cos\varphi\cdot T .
   \end{aligned}
   \tag{5}\label{eq:cp-mean}
   $$

3. **除以周期，得到有功功率。** 倍频项在平均值上下的偏差恰好抵消，功率表读出的就是式 $\eqref{eq:cp-product}$ 中的常数项。

   $$
   P_L=\frac{E_T}{T}=U_L^{\rm eff} I_L^{\rm eff}\cos\varphi .
   \tag{6}\label{eq:cp-P}
   $$

### 2.3 固定电压和电流的有效值，只改变相位差

代入引例的读数，得到

$$
\begin{aligned}
E_T&=220\times10\times0.8\times0.02=35.2\ \mathrm J,\\
P_L&=\frac{35.2}{0.02}=1760\ \mathrm W .
\end{aligned}
\tag{7}\label{eq:cp-joule}
$$

如果把负载换成同样流过 10 A 的纯电阻，电流与电压同相，每周期吸收 $2200\times0.02=44$ J。引例每周期比它少吸收 8.8 J，一秒有 50 个周期，两种负载的**平均功率相差 440 W**。

这 8.8 J 是两种工况净吸收能量的差值。要单独计算引例中返回电源的能量，还得对 $p_L(t)<0$ 的区间积分。

把式 $\eqref{eq:cp-P}$ 写成 $P_L=U_L^{\rm eff}(I_L^{\rm eff}\cos\varphi)$，括号里恰好是 $10\times0.8=8$ A。**电流表明明读 10 A，为什么计算有功时只用到了 8 A？**

## 3. 无功功率：10 A 电流怎样分成 8 A 和 6 A？

### 3.1 把电流沿两个垂直方向分解

把电压相量水平向右画。引例的电流相量长 10 A，向下偏转约 $36.87^\circ$。沿水平方向投影得到 8 A，沿竖直向下的方向投影得到 6 A。这就是第 2 篇写出的 $\overline I_L=(8-j6)\ \mathrm A$。

在时域也能找到这两个数。展开电流的余弦差角公式，

$$
\begin{aligned}
i_L(t)&=\sqrt2 I_L^{\rm eff}\cos(\omega t-\varphi)\\
&=\sqrt2\big(I_P\cos\omega t+I_Q\sin\omega t\big),\\
I_P&=I_L^{\rm eff}\cos\varphi,\qquad I_Q=I_L^{\rm eff}\sin\varphi .
\end{aligned}
\tag{8}\label{eq:cp-projection}
$$

- **同相分量**的系数 $I_P=8$ A。它与电压同时过零、同时达到峰值。
- **正交分量**的系数 $I_Q=6$ A。因为 $\sin\omega t=\cos(\omega t-90^\circ)$，这里把**滞后电压 90°** 的方向选为正方向。若电流超前电压，$I_Q$ 就为负。

这里 $I_P$、$I_Q$ 是带方向的投影，分量的有效值分别为 $\lvert I_P\rvert$ 和 $\lvert I_Q\rvert$。这两个系数描述同一条电流波形。它们的方向互相垂直，所以 $I_L^{\rm eff}=\sqrt{I_P^2+I_Q^2}=\sqrt{8^2+6^2}=10$ A。把 10 A 减去 8 A 得不到竖直投影。

### 3.2 分别乘以电压，哪一项能留下净能量？

把式 $\eqref{eq:cp-projection}$ 的两项分别乘以 $u_L(t)=\sqrt2 U_L^{\rm eff}\cos\omega t$，比较它们对瞬时功率的贡献。

| 电流分量 | 与电压相乘，化简后 | 一个周期的平均值 |
| --- | --- | --- |
| $\sqrt2 I_P\cos\omega t$ | $U_L^{\rm eff} I_P(1+\cos 2\omega t)$ | $U_L^{\rm eff} I_P$ |
| $\sqrt2 I_Q\sin\omega t$ | $U_L^{\rm eff} I_Q\sin 2\omega t$ | 0 |

第一行的常数项正是第 2 节算出的有功功率。第二行在零轴上下的面积相等，虽然整周期净贡献为零，却能改变能量传递的大小和方向。把第二行的有符号系数定义为**无功功率** $Q_L$，单位为乏（var）。

$$
\begin{aligned}
P_L&=U_L^{\rm eff} I_P=U_L^{\rm eff} I_L^{\rm eff}\cos\varphi=1760\ \mathrm W,\\
Q_L&=U_L^{\rm eff} I_Q=U_L^{\rm eff} I_L^{\rm eff}\sin\varphi=1320\ \mathrm{var}.
\end{aligned}
\tag{9}\label{eq:cp-Q}
$$

将表中的两行相加，得到与式 $\eqref{eq:cp-product}$ 等价的表达式。这里仍以电压的正峰顶为时间起点。

$$
p_L(t)=P_L(1+\cos 2\omega t)+Q_L\sin 2\omega t .
\tag{10}\label{eq:cp-rebuild}
$$

**代回 6 ms 验算。** 同相分量贡献约 $+336.13$ W，正交分量贡献约 $-775.88$ W，合计约 $-439.75$ W。这就解释了第 1 节中功率为什么会变成负值。若 $Q_L=0$，第一项仍会随时间起伏，所以仅凭功率曲线有波动，无法判断无功是否为零。

### 3.3 交互实验一　改变相位差，哪些读数会变？

**实验目的**　保持 220 V、10 A 和 50 Hz 不变。先验证有功由同相电流决定，再比较超前和滞后，看看功率表能否区分这两种情况。

实验面板上方的电压和电流各自除以峰值，方便比较过零时刻。下方功率图的绿色面积减去红色面积得到净能量，除以周期就是水平虚线的高度。功率图下的两项相加，应等于游标处的瞬时功率。

<iframe src="./circuit_basics_3_ACPower.html?wave" title="电流分量、瞬时功率和每周期净能量" loading="lazy" style="display:block;width:100%;height:740px;border:0"></iframe>

1. **选“同相”。** 同相电流为 10 A，正交电流为零。功率曲线始终在零轴上或上方，每周期净吸收 44 J。
2. **选“滞后 36.87°”。** 将游标从 6 ms 移到 10 ms。瞬时功率从约 $-440$ W 变为 $3520$ W，平均功率一直是 1760 W。6 ms 处的瞬时功率与第 2.3 节的平均功率差恰好大小相近，后者与游标位置无关。
3. **选“超前 36.87°”。** 同相电流仍为 8 A，$I_Q$ 变为 $-6$ A。回送能量的时段改变，$P_L$ 保持 1760 W，$Q_L$ 变为 $-1320$ var。
4. **选“滞后 90°”。** 红、绿面积相等，每周期净吸收 0 J。观察电流表读数，它仍为 10 A。

{% note info %}
**只有采样波形，怎样分别求出有功和无功？**

原电压与电流相乘再平均，留下同相分量。将电压延迟四分之一周期，余弦就变为正弦。这时再相乘、求平均，留下的恰好是正交分量。

$$
\begin{aligned}
P_L&=\frac1T\int_0^T u_L(t)i_L(t)\,\mathrm dt,\\
Q_L&=\frac1T\int_0^T u_L(t-T/4)i_L(t)\,\mathrm dt .
\end{aligned}
\tag{11}\label{eq:cp-quarter}
$$

第二行适用于本文的同频正弦信号。延迟电压是计算时的操作，实际通过负载端口的功率仍取同一时刻的电压和电流相乘。
{% endnote %}

实验中，电流从滞后改为超前，三块表的读数完全相同，只有带符号的 $Q_L$ 记录了这个区别。能否像用相量记录电流的两个分量那样，用一个复数同时记录 $P_L$ 和 $Q_L$？

## 4. 复功率与视在功率：2200 是哪个量？

### 4.1 从电流三角形得到功率三角形

先看下图的电流三角形。将竖直分量从向下 6 A 翻到向上 6 A，再把三条边的长度都乘以电压有效值 220 V，就得到引例的**功率三角形**。切换到电流超前的情况，观察两幅图中哪些边改变了方向。

<iframe src="./circuit_basics_3_ACPower.html?projection" title="电流三角形与功率三角形的对应关系" loading="lazy" style="display:block;width:100%;height:430px;border:0"></iframe>

下表按引例的滞后情况列出各边的对应关系。

| 位置 | 电流三角形 | 功率三角形 |
| --- | --- | --- |
| 水平投影 | $I_P=8$ A | 有功功率 $P_L=1760$ W |
| 竖直投影（向上为正） | $-I_Q=-6$ A | 无功功率 $Q_L=+1320$ var |
| 从原点指向终点的箭头 | $(8-j6)$ A | 复功率 $(1760+j1320)$ VA |
| 斜边长度 | 电流有效值 10 A | 视在功率 2200 VA |

在复平面中，把横坐标 $P_L$ 和纵坐标 $Q_L$ 合成的复数称为**复功率** $\overline S_L$。把它的模称为**视在功率** $S_L$，单位为伏安（VA）。

$$
\begin{aligned}
\overline S_L&=P_L+jQ_L,\\
S_L&=\lvert\overline S_L\rvert=\sqrt{P_L^2+Q_L^2}\\
&=U_L^{\rm eff}\sqrt{I_P^2+I_Q^2}=U_L^{\rm eff} I_L^{\rm eff} .
\end{aligned}
\tag{12}\label{eq:cp-triangle}
$$

**回到引例。** $220\times10=2200$ 给出斜边长度，功率表读出的 1760 是水平投影。求另一条直角边要用勾股定理，

$$
\lvert Q_L\rvert=\sqrt{2200^2-1760^2}=1320\ \mathrm{var}.
$$

这与第 3 节由 $220\times6$ 算出的结果一致。**440 是斜边与水平边的数值之差。** 只看三块表可以确定无功的大小，补上示波器测得的滞后关系，才知道本例应取正号。

### 4.2 为什么计算复功率时要对电流取共轭？

先看刚才“翻转竖直分量”的操作。在复平面上，$8-j6$ 变为 $8+j6$，正好是取复共轭。以电压为参考，直接计算就得到 $220(8+j6)=1760+j1320$。

如果时间原点没有选在电压峰顶，设电压和电流的初相角分别为 $\alpha$、$\beta$。按第 2 篇的有效值相量定义，

$$
\overline U_L=U_L^{\rm eff} e^{j\alpha},\qquad
\overline I_L=I_L^{\rm eff} e^{j\beta},\qquad
\varphi=\alpha-\beta .
\tag{13}\label{eq:cp-phasor}
$$

我们需要保留相角差 $\alpha-\beta$。两个相量直接相乘会把相角相加，而取电流的共轭能把 $\beta$ 变为 $-\beta$。将式 $\eqref{eq:cp-Q}$ 代回复功率定义，

$$
\begin{aligned}
\overline S_L
&=U_L^{\rm eff} I_L^{\rm eff}(\cos\varphi+j\sin\varphi)\\
&=U_L^{\rm eff} e^{j\alpha} I_L^{\rm eff} e^{-j\beta}\\
&=\overline U_L\,\overline I_L^{\,*}.
\end{aligned}
\tag{14}\label{eq:cp-S}
$$

换一个时间起点，让两个相角都增加 30°。物理电路没有变化，计算出的功率也应保持不变。

| 电压相角 | 电流相角 | 直接相乘的相角 | 对电流取共轭后相乘的相角 |
| ---: | ---: | ---: | ---: |
| 0° | −36.87° | −36.87° | 36.87° |
| 30° | −6.87° | 23.13° | 36.87° |

若改为对电压取共轭，得到的是 $P_L-jQ_L$。本文约定滞后电流对应正无功，因此对电流取共轭。复功率记录的是稳态下两条波形的关系。需要某一时刻的功率时，应使用式 $\eqref{eq:cp-instant}$ 或在电压初相角为零时使用式 $\eqref{eq:cp-rebuild}$。

{% note info %}
**用直角坐标验算。** 若 $\overline U_L=a+jb$、$\overline I_L=c+jd$，则

$$
(a+jb)(c-jd)=(ac+bd)+j(bc-ad).
\tag{15}\label{eq:cp-dot}
$$

实部 $ac+bd$ 就是两个向量的内积，等于 $U_L^{\rm eff} I_L^{\rm eff}\cos\varphi$。这个结果与第 2 节从波形积分得到的有功功率相同。
{% endnote %}

### 4.3 功率因数怎样影响设备能供出的有功？

功率三角形的水平边与斜边之比称为**功率因数**。在本文的正弦条件下，

$$
\lambda=\frac{P_L}{S_L}=\cos\varphi=\frac{1760}{2200}=0.8 .
\tag{16}\label{eq:cp-pf}
$$

假设电源直接接到负载，输出 220 V，允许的最大电流为 10 A。只考虑这个电流上限，电源最多能供出 2200 VA。

- 功率因数为 1 时，最多供出 2200 W 有功。
- 功率因数为 0.8 时，最多供出 1760 W 有功。若仍要求 2200 W，电流就要达到 $2200/(220\times0.8)=12.5$ A。

功率因数 0.8 并不表示设备把 20% 的输入电能浪费掉了。要理解负载吸收的能量去了哪里，还得回到电路中，看看哪些元件消耗能量、哪些元件暂时储存能量。

## 5. 从负载内部看功率：返回电源的能量从哪里来？

### 5.1 电感和电容怎样吸收与返还能量

先回到实验一的 6 ms。此时电阻仍在发热，端口却在向外送电。要找到这部分能量的来源，可以从两个理想储能元件入手。电感量用 $L$ 表示，单位 H。电容量用 $C$ 表示，单位 F。为区别负载下标 $L$，分别用 $\rm ind$ 和 $\rm cap$ 标记电感和电容。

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

对纯电阻，电压除以电流得到电阻。把同一元件的电压相量除以电流相量，得到它的**阻抗** $Z=\overline U/\overline I$，单位为 $\Omega$。这个复数同时描述电压与电流的有效值之比和相角差。

第 2 篇用 $e^{j\omega t}$ 还原随时间变化的信号。因为 $\frac{\mathrm d}{\mathrm dt}e^{j\omega t}=j\omega e^{j\omega t}$，对正弦量求导相当于将相量乘以 $j\omega$。把第 5.1 节的元件关系写成相量形式，就可以逐个求出阻抗。

| 元件 | 电压与电流的相量关系 | 阻抗 |
| --- | --- | --- |
| 电阻 | $\overline U_R=R_L\overline I_R$ | $R_L$ |
| 电感 | $\overline U_{\rm ind}=j\omega L\overline I_{\rm ind}$ | $j\omega L=jX_{\rm ind}$ |
| 电容 | $\overline I_{\rm cap}=j\omega C\overline U_{\rm cap}$ | $1/(j\omega C)=-jX_{\rm cap}$ |

用正数 $X_{\rm ind}=\omega L$、$X_{\rm cap}=1/(\omega C)$ 分别表示感抗和容抗的大小。未接入的元件用导线代替，相应电抗项取零。

串联时三个元件流过同一电流。把表中的电压相量相加，再提出公因子 $\overline I_L$，便得到 $\overline U_L=Z_L\overline I_L$。将它代入式 $\eqref{eq:cp-S}$，注意到电流相量乘以自身的共轭恰好等于有效值的平方，得到

$$
\begin{aligned}
Z_L&=R_L+j(X_{\rm ind}-X_{\rm cap}),\\
\overline S_L&=Z_L\overline I_L\overline I_L^*=Z_L (I_L^{\rm eff})^2,\\
P_L&=R_L (I_L^{\rm eff})^2,\qquad
Q_L=(X_{\rm ind}-X_{\rm cap})(I_L^{\rm eff})^2 .
\end{aligned}
\tag{18}\label{eq:cp-impedance}
$$

由式 $\eqref{eq:cp-impedance}$，$R_L>0$ 时 $\tan\varphi=(X_{\rm ind}-X_{\rm cap})/R_L$。单个理想储能元件的相角为 ±90°，整个负载的相角可以连续变化。

### 5.3 RL 串联　从三块表的读数反推元件参数

已知引例的电流滞后，先尝试用电阻和理想电感串联来复现它。将式 $\eqref{eq:cp-impedance}$ 反过来用，分别用有功和无功除以电流有效值的平方。

$$
\begin{aligned}
R_L&=\frac{P_L}{(I_L^{\rm eff})^2}=\frac{1760}{10^2}=17.6\ \Omega,\\
X_{\rm ind}&=\frac{Q_L}{(I_L^{\rm eff})^2}=\frac{1320}{10^2}=13.2\ \Omega,\\
L&=\frac{X_{\rm ind}}{2\pi f}\approx42.02\ \mathrm{mH}.
\end{aligned}
\tag{19}\label{eq:cp-inverse}
$$

这一组参数能复现设备在 50 Hz 下的端口特性。仅凭这组读数，无法唯一确定设备内部的接线。下面三例都取负载端电压 220 V、频率 50 Hz、电阻 $17.6\ \Omega$，计算使用未舍入的元件参数。

只接电阻与电感，$Z_L=17.6+j13.2\ \Omega$，阻抗模为 22 Ω。电流为

$$
\overline I_L=\frac{220}{17.6+j13.2}=8-j6\ \mathrm A,\qquad
\overline S_L=1760+j1320\ \mathrm{VA}.
\tag{20}\label{eq:cp-RL}
$$

式 $\eqref{eq:cp-RL}$ 同时复现了引例的三块表读数和示波器上的相位差。电流滞后约 36.87°。每周期电阻消耗 35.2 J，电感的磁场能量则随电流大小反复变化。最大储能发生在电流绝对值达到峰值时，

$$
W_{\rm ind,max}=\frac12 L(\sqrt2 I_L^{\rm eff})^2
=L(I_L^{\rm eff})^2=\frac{Q_{\rm ind}}{\omega}\approx4.20\ \mathrm J .
\tag{21}\label{eq:cp-magnetic}
$$

式 $\eqref{eq:cp-magnetic}$ 区分了 1320 var 和 4.20 J。前者是电感的无功功率，后者是磁场中最多存有的能量。当电感释放能量的速率超过电阻当时的发热功率时，多出的部分经过端口返回电源。用实验一的 6 ms 验算，电阻发热功率约为 $17.6\times4.574^2\approx368$ W，端口功率约为 $-440$ W。由 $p_L=p_R+p_{\rm ind}$，电感此刻以约 808 W 的速率释放能量，其中约 368 W 供电阻发热，其余约 440 W 返回电源。

### 5.4 RC 串联　电容储能，电流超前

保持电阻不变，要让电流由滞后变为超前，同时维持 10 A 的读数，可以把感抗换成大小相同的容抗。取 $C=1/(13.2\omega)\approx241.14\ \mu\mathrm F$，得到 $Z_L=17.6-j13.2\ \Omega$。阻抗模不变，电流变成 $8+j6$ A，超前约 36.87°。复功率为 $1760-j1320$ VA。有功、视在功率和电阻发热量均与 RL 例相同。

电容两端的有效值电压是 $U_{\rm cap}^{\rm eff}=I_L^{\rm eff} X_{\rm cap}=132$ V。计算电容储能时应使用这个电压，不能用整个负载的 220 V。

$$
W_{\rm cap,max}=\frac12 C(\sqrt2 U_{\rm cap}^{\rm eff})^2
=C (U_{\rm cap}^{\rm eff})^2
=\frac{\lvert Q_{\rm cap}\rvert}{\omega}\approx4.20\ \mathrm J .
\tag{22}\label{eq:cp-electric}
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
\tag{23}\label{eq:cp-resonance}
$$

式 $\eqref{eq:cp-resonance}$ 中两个元件各自两端都有 $12.5\times13.2=165$ V。电流达到峰值时，电感磁场储能最大，电容电压为零。再过四分之一周期，电流为零，电容电场储能最大。理想谐振时两者瞬时功率互为相反数，因此电源端只看到电阻的功率。

### 5.6 交互实验二　端口无功为零，电感和电容还在储能吗？

**实验目的**　先比较 RL 和 RC，检验相同的电表读数能否对应不同的储能元件。再把两个元件串在一起，比较每个元件的无功与端口净无功。

<iframe src="./circuit_basics_3_ACPower.html?circuit" title="串联 RL、RC 和 RLC 电路的元件参数与无功功率" loading="lazy" style="display:block;width:100%;height:660px;border:0"></iframe>

1. 保持 50 Hz 和初始元件参数，依次切换 RL、RC、RLC，核对第 5.3 至 5.5 节的电流相量和各元件无功。滑块旁括号内的倍数以初始电感量、电容量为基准。
2. 选 RLC，将频率降到 25 Hz。感抗减半为 6.6 Ω，容抗大小加倍至 26.4 Ω，总电抗为负，电流超前。
3. 将频率升到 100 Hz。感抗变为 26.4 Ω，容抗大小变为 6.6 Ω。观察电流有效值相同、相角和无功反号的两个工作点。
4. 恢复初值，在 50 Hz 下把电容调为原来的两倍。先根据 $X_{\rm cap}=1/(\omega C)$ 判断电路呈感性还是容性，再查看结果。此时容抗大小减半为 6.6 Ω，感抗仍为 13.2 Ω，所以电流滞后。

串联谐振时，端口无功降到了零，电流却从 10 A 增至 12.5 A。若我们的目标是让线路少发热，能否让原负载继续按 1760 W 工作，只改变线路需要承担的电流？

## 6. 从供电线路看功率：负载有功不变，怎样降低线损？

### 6.1 先算未补偿时的线路损耗

回到第 5.3 节的 RL 负载。现在在电源和负载之间接入一条有电阻的线路，负载端仍保持 220 V。即使负载在某些时刻把能量返还给电源，流过导线的电流仍会使导线发热。在电压有效值已知时，视在功率直接给出电流有效值。令 $R_\ell$ 为线路往返总电阻，假设没有分支，$I_\ell^{\rm eff}=I_L^{\rm eff}$。

$$
I_\ell^{\rm eff}=\frac{S_L}{U_L^{\rm eff}},\qquad
P_{\rm loss}=R_\ell (I_\ell^{\rm eff})^2
=R_\ell\frac{P_L^2+Q_L^2}{(U_L^{\rm eff})^2}.
\tag{24}\label{eq:cp-loss}
$$

由式 $\eqref{eq:cp-loss}$，在 220 V 下，2.2 kVA 对应 10 A。若在 110 V 下传送相同的 2.2 kVA，电流会变成 20 A。因此由视在功率判断线路电流时，还要知道端电压。

引例中，线路往返总电阻取 $R_\ell=1\ \Omega$。把电流分解代回第 1 篇的发热公式，可以直接看出这 100 W 线损是怎样形成的。

$$
P_{\rm loss}=R_\ell(I_P^2+I_Q^2)
=1\times(8^2+6^2)=64+36=100\ \mathrm W .
\tag{25}\label{eq:cp-extra}
$$

正交电流对负载的平均功率贡献为零，却使线路多发热 36 W。若能让 6 A 的正交电流在负载附近得到补偿，线路只需承担同相的 8 A。

### 6.2 并联补偿怎样抵消线路电流的正交分量？

第 5.1 节说明，理想电容的电流超前其两端电压 90°。把电容并联在原负载两端，它和负载共用同一个端电压，恰好能提供方向与负载正交电流相反的电流。规定 $q>0$ 表示电容向节点供应无功。保持负载端电压为 220 V，原负载仍吸收 1760 W 和 1320 var。为保持端电压不变，允许电源端电压相应调整。

以负载端电压为实轴，原负载电流为 $8-j6$ A。补偿器按吸收方向的复功率为 $-jq$，对应电流为 $jq/U_L^{\rm eff}$。在分支处应用基尔霍夫电流定律，

$$
\begin{aligned}
Q_{\rm net}&=Q_L-q,\\
\overline I_\ell&=\overline I_L+\overline I_{\rm cap}
=\frac{P_L-jQ_{\rm net}}{U_L^{\rm eff}}.
\end{aligned}
\tag{26}\label{eq:cp-comp}
$$

式 $\eqref{eq:cp-comp}$ 说明，补偿器提供了一条额外的电流通路。此时功率三角形表示线路末端整个并联组合的净需求。原负载电流仍为 10 A，线路电流可以变化。

当 $q=1320\ \mathrm{var}$ 时，电容支路电流相量为 $+j6$ A。在线路与两个支路的连接点，

$$
\overline I_\ell=(8-j6)+j6=8+j0\ \mathrm A .
$$

**原负载支路仍流过 10 A，电源侧的线路只流过 8 A。** 相同的负载端电压下，电源供出的有功由 $1760+100=1860$ W 降至 $1760+64=1824$ W，恰好节省了上面算出的 36 W 线损。

**需要并联多大的电容？** 由第 5.2 节的电容相量关系，电容电流有效值为 $\omega C U_L^{\rm eff}$。要使它等于 6 A，在 50 Hz 下需要

$$
C=\frac{6}{2\pi\times50\times220}\ \mathrm F
\approx86.81\ \mu\mathrm F .
$$

第 5.4 节的串联电容两端只有 132 V，流过 10 A。这里的并联电容两端是 220 V，只需流过 6 A。两者的无功大小相同，所需的电容量却不同。

### 6.3 交互实验三　补偿电容越大，线路损耗越小吗？

**实验目的**　固定负载端电压和原负载的有功，改变补偿量。观察功率三角形的水平边是否变化，再把竖边的变化与电流、线损联系起来。图中虚线标出的 10 A 是本例给定的线路电流上限。

<iframe src="./circuit_basics_3_ACPower.html?capacity" title="无功补偿、功率三角形、线路电流与线路损耗" loading="lazy" style="display:block;width:100%;height:520px;border:0"></iframe>

| 补偿量 $q$ / var | 净无功 / var | 线路电流相量 / A | 线路损耗 / W |
| ---: | ---: | --- | ---: |
| 0 | +1320 | $8-j6$ | 100 |
| 1320 | 0 | $8+j0$ | 64 |
| 2640 | −1320 | $8+j6$ | 100 |
| 3300 | −1980 | $8+j9$ | 145 |

1. **从“不补偿”切换到“完全补偿”。** 竖边缩短到零，斜边最短。线路电流从 10 A 降至 8 A，损耗下降 36%。
2. **切换到“过补偿”。** 竖边向下，长度又回到 1320 var。线路电流与未补偿时大小相同，超前、滞后关系相反。
3. **选择“超过 10 A”。** 此时 $q=3300$ var，线路电流为 $\sqrt{8^2+9^2}\approx12.04$ A，损耗增至 145 W。即使负载有功没变，过量补偿也能让线路过载。

{% note warning %}
**同样是净无功为零，为什么两次实验的电流变化相反？**

- **实验二改变串联阻抗。** 电压和电阻固定，谐振时阻抗模最小，负载电流增至 12.5 A，有功也增至 2750 W。
- **实验三增加并联支路。** 端电压和原负载有功固定，完全补偿时线路电流降至 8 A，原负载仍吸收 1760 W。

比较前先确认固定了哪些量，以及电流表装在哪一条支路上。对于多节点网络，还需要重新求解各节点电压。
{% endnote %}

## 7. 小结与自测

**再读一次引例中的三块表。** 未接补偿电容时，电压表和电流表的读数相乘得到 2200 VA，对应 220 V 下的 10 A 线路电流。功率表读出的 1760 W 对应每周期净吸收的 35.2 J。结合示波器测得的电流滞后关系，才能写出完整的复功率。

$$
\underbrace{220}_{\text{电压有效值}}\,
\underbrace{(8+j6)}_{\text{电流相量的共轭}}
=\underbrace{1760+j1320}_{\text{复功率}}\ \mathrm{VA}.
$$

{% note success %}
- **算能量**　对瞬时功率 $p_L(t)=u_L(t)i_L(t)$ 积分。一个周期的净能量除以周期就是有功功率。
- **算复功率**　用有效值相量相乘，电流取共轭。实部是有功，虚部是有符号的无功。
- **算电流**　已知负载端电压和功率，先由功率三角形求 $S_L$，再用 $I_L^{\rm eff}=S_L/U_L^{\rm eff}$。若还需要方向和相位，可直接用 $\overline I_L=(\overline S_L/\overline U_L)^*$。
- **看储能**　理想电感和电容可以交换能量。端口无功为零，也可能存在大小相等、符号相反的元件无功。
{% endnote %}

**自测**　某单相负载端电压为 $200\angle0^\circ$ V，吸收有功 4 kW，功率因数为 0.8，电流滞后。求负载电流相量。若线路电阻为 1 Ω 且无其他支路，线路损耗是多少？

**验算**　$S_L=4/0.8=5$ kVA，$Q_L=+\sqrt{5^2-4^2}=3$ kvar。于是 $\overline I_L=(4000-j3000)/200=20-j15$ A。电流有效值为 25 A，线损为 $1\times25^2=625$ W。若只用有功除以电压，会漏掉 15 A 的正交分量。

上一篇 [正弦交流信号的相量表示](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_ACvector/) · 下一篇 [三相电与三相功率](/posts/Power_Systems/Circuit_Theory/Circuit_Basics_4_ACThreePhase/) · 延伸阅读 [从恒功率负载到平衡三相](/posts/Power_Systems/Circuit_Theory/Flow_3_Models/)
