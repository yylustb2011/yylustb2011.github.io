---
title: 潮流自学 · 03 负载模型、平衡三相与标幺值
date: 2026-12-20 00:56:00
categories: [电力系统, 电路理论]
tags: [潮流自学, 潮流计算, 标幺值]
permalink: posts/Power_Systems/Circuit_Theory/Flow_3_Models/
local_assets: [flow-lab.html]
math: true
---

一条线路已足以出现两个电压解。弄清原因后，把实际馈线的数据换算成可直接写入方程的数。

<!-- more -->

[返回路线总览](/posts/Power_Systems/Circuit_Theory/Flow_0_Roadmap/)　·　第 3 单元 / 共 8 单元

## 例 07　负载模型决定潮流方程是否线性

先回到直流，排除相角的干扰。固定 $U_s=220$ V、$R_\ell=1\ \Omega$。比较 10 Ω 电阻和 4 000 W 恒功率负载。在 200 V 时两者都取 20 A，若单独给负载施加 160 V，前者要 16 A，后者要 25 A。

### 负载电压由谁决定

电源固定 $U_s$，线路满足 $U_s-U_L=R_\ell I_\ell$，串联要求 $I_\ell=I_L$。若再给定 $I_L=U_L/R_L$，消去电流即得分压式 $U_L=U_sR_L/(R_\ell+R_L)$。恒功率设备则会在调节能力范围内改变电流，使 $U_LI_L=P_L$。先假设它能在所有正电压下做到这一点。

1. 画出线路能送出的电流 $I_\ell=(U_s-U_L)/R_\ell$。
2. 叠加电阻的直线 $I_L=U_L/R_L$，再叠加恒功率曲线 $I_L=P_L/U_L$。
3. 寻找满足 $I_\ell=I_L$ 的交点，检查每个交点的线路损耗。

将负载要求的电流代入 KVL，有 $U_L=U_s-R_\ell P_L/U_L$。两边乘以非零的 $U_L$ 后移项，得到

$$
U_L^2-U_sU_L+R_\ell P_L=0,\quad
P_{L,\max}=\frac{U_s^2}{4R_\ell}=12.1\ \mathrm{kW}.
\tag{1}\label{eq:f03-two}
$$

### 二次方程里的三项各是什么意思

式 $\eqref{eq:f03-two}$ 中 $U_L^2$ 来自负载端电压乘自身，$-U_sU_L$ 来自电源项移到左边，$R_\ell P_L$ 来自线路压降乘负载端电压。三项单位都是 $\mathrm V^2$，因为 $\Omega\cdot\mathrm W=(\mathrm V/\mathrm A)(\mathrm V\cdot\mathrm A)$。若要看真实功率收支，应把原来的 KVL **乘以电流**，得到 $U_sI_\ell=P_L+R_\ell I_\ell^2$。

$$
U_{L,\pm}=\frac{U_s\pm\sqrt{U_s^2-4R_\ell P_L}}{2},
\qquad P_L=\frac{U_L(U_s-U_L)}{R_\ell}.
\tag{2}\label{eq:f03-roots}
$$

用式 $\eqref{eq:f03-roots}$ 验算 $P_L=4000$ W 的两个交点。

| 工作点 | $U_L$ / V | $I_\ell$ / A | $U_\ell$ / V | $P_s$ / W | $P_L$ / W | $P_{\rm loss}$ / W |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 高压 | 200 | 20 | 20 | 4400 | 4000 | 400 |
| 低压 | 20 | 200 | 200 | 44000 | 4000 | 40000 |

两个解都满足能量守恒。低压解需要十倍电流，线损增至一百倍。实际设备还有电流上限和工作电压范围，稳态方程本身也不足以判断动态稳定性。

### 为什么有时完全无解

把 $P_L$ 看成 $U_L$ 的函数，得到一条开口向下的抛物线。斜率 $(U_s-2U_L)/R_\ell$ 在 110 V 处为零，对应最大可传功率 12.1 kW。此时判别式也恰好为零。将下图调到讲义中的 7.6 kW，两个电压约为 42.92 V 和 177.08 V。再试 13 kW，水平线已高于曲线顶点。

<iframe src="./flow-lab.html?dc" title="恒功率负载的两解、重根和无解" loading="lazy" style="width:100%;height:390px;border:0"></iframe>

**过渡练习**　从 220 V 开始反复计算 $U_L^{(k+1)}=220-4000/U_L^{(k)}$。前两次为 201.818 V、200.180 V。说明这是先根据负载算电流，再根据线路算电压。

## 例 08　平衡三相可以用一个相回路表示

### 中性点与相电压

先画一个对称星形负载。三只相同的阻抗 $Z$ 各有一端接在一起，公共点 $n$ 叫负载中性点。电源也接成星形，公共点记为 $N$。先忽略相线压降，用理想中性线连接两点。

```text
A ───→ IA ───[ Z ]──┐
B ───→ IB ───[ Z ]──● n ─── 中性线 ─── N
C ───→ IC ───[ Z ]──┘
```

把 $N$ 选作参考，$v_N(t)=0$，此时 $v_n(t)=v_N(t)$。选择参考点是一种记账约定，接地则是实际电气连接。若无中性线且负载不平衡，$n$ 的电位可能偏移。

相线与中性点之间的电压称为相电压，例如 $u_{AN}=v_A-v_N$。取正序 A、B、C，令 $U_{\rm ph}$ 表示共同的相电压有效值。三条波形依次相差三分之一个周期。

$$
\begin{aligned}
u_{AN}(t)&=\sqrt2U_{\rm ph}\cos\omega t,&\overline U_{AN}&=U_{\rm ph}\angle0^\circ,\\
u_{BN}(t)&=\sqrt2U_{\rm ph}\cos(\omega t-120^\circ),&\overline U_{BN}&=U_{\rm ph}\angle(-120^\circ),\\
u_{CN}(t)&=\sqrt2U_{\rm ph}\cos(\omega t+120^\circ),&\overline U_{CN}&=U_{\rm ph}\angle120^\circ .
\end{aligned}
\tag{3}\label{eq:f03-wave}
$$

式 $\eqref{eq:f03-wave}$ 逐行用 $u_{kN}(t)=\sqrt2\operatorname{Re}(\overline U_{kN}e^{j\omega t})$ 还原。三根等长箭头之和为零，除以共同的 $Z$ 后电流之和也为零。由 KCL，中性线电流瞬时值始终为零。因此在对称条件下可以省去这根线，仍用中性点作为每相回路的参考。

### 为什么两根相线间的电压会更大

线电压是两根相线间的电位差，如 $u_{AB}=u_{AN}-u_{BN}$。三种配对通常按 AB、BC、CA 书写，若交换测量端子，$u_{BA}=-u_{AB}$。从 B 箭头尖端指向 A 箭头尖端，就是相量相减的结果。

$$
\frac{\overline U_{AB}}{U_{\rm ph}}
=1-\left(-\frac12-j\frac{\sqrt3}{2}\right)
=\frac32+j\frac{\sqrt3}{2}=\sqrt3\angle30^\circ .
\tag{4}\label{eq:f03-line}
$$

也可用余弦定理检查式 $\eqref{eq:f03-line}$ 的长度平方，$U_{AB}^2=2U_{\rm ph}^2(1-\cos120^\circ)=3U_{\rm ph}^2$。三个线电压有效值都为 $U_{\rm LL}=\sqrt3U_{\rm ph}$，相角依次为 30°、−90°、150°，峰值均为 $\sqrt6U_{\rm ph}$。

<iframe src="./flow-lab.html?abc" title="三相旋转向量及线电压的向量差" loading="lazy" style="width:100%;height:390px;border:0"></iframe>

图中取线电压有效值 12.66 kV、频率 50 Hz。左图画的是相量乘以共同旋转因子后的向量，右图为水平投影乘以 $\sqrt2$ 得到的瞬时电压。

在 0° 时，A 相瞬时电压为峰值，B、C 各为负半峰值。转到 60°，观察 AB 向量的水平投影变成零。线电压的**瞬时值**可以为零，有效值仍保持不变。

**复现讲义中的 82°。** 相电压峰值为 $12.66\sqrt{2/3}\approx10.337$ kV。依次乘以 $\cos82^\circ$、$\cos(-38^\circ)$ 和 $\cos202^\circ$，三个瞬时读数约为 1.439、8.146、−9.584 kV。未舍入时三者之和为零，$u_{AB}$ 则约为 −6.707 kV。

### 星形接法中，线电流为何等于相电流

以 A 线为例，电流从导线进入 A 相阻抗，中间没有分支，KCL 给出 $\overline I_A=\overline I_{An}$。B、C 同理。三角形接法的线端会分流，不能直接使用这个等式。恢复每相相同的线路阻抗后，仍可对 A 相单独列 KVL 求解，另两相结果只需分别旋转 −120°、120°。

### 一相功率为什么可以乘三

在同一测量截面上，B 相的电压和电流都比 A 相多乘 $e^{-j120^\circ}$。计算复功率时电流取共轭，两个旋转因子相消。C 相同理。因此三相复功率相等，相加得到三相总复功率。合并前面的线电压关系，有

$$
\overline U_{AB}=\overline U_{AN}-\overline U_{BN}
=\sqrt3 U_{\rm ph}\angle30^\circ,\quad
\overline S_{3\phi}=3\overline U_{AN}\overline I_A^* .
\tag{5}\label{eq:f03-abc}
$$

设 $\varphi$ 是同一相的相电压与相电流之角差。由式 $\eqref{eq:f03-abc}$，

$$
\begin{aligned}
S_{3\phi}&=3U_{\rm ph}I_A=\sqrt3 U_{\rm LL} I_A,\\
P_{3\phi}&=S_{3\phi}\cos\varphi,\qquad
Q_{3\phi}=S_{3\phi}\sin\varphi .
\end{aligned}
\tag{6}\label{eq:f03-total}
$$

### 两条路径算同一根导线上的电流

假设线电压 12.66 kV、三相总视在功率 10 MVA。按式 $\eqref{eq:f03-total}$，用 kVA 除以 kV 正好得到 A。

- **按每相算。** 每相约 3333.33 kVA，相电压约 7.309 kV。$I_A=(10000/3)/(12.66/\sqrt3)\approx456.04$ A。
- **按三相算。** $I_A=10000/(\sqrt3\times12.66)\approx456.04$ A。这里的 $\sqrt3$ 来自 $3/\sqrt3$，已经计入三相总功率。

**查错**　线电压相量还带有 30° 的相移，不能直接替换上式中的相电压。三相明显不平衡时，本课程的单相等效不再适用。可回看[三相功率例题](/posts/Power_Systems/Power_System_Analysis/Power_1_Current/)。

## 例 09　用同一组基准把线路和负载换成标幺值

标幺值就是实际量除以同类基准量。取三相容量基准 $S_B=10$ MVA、线电压基准 $U_B=12.66$ kV。相电压基准为 $U_B/\sqrt3$。

$$
I_B=\frac{S_B}{\sqrt3 U_B},\qquad
Z_B=\frac{U_B/\sqrt3}{I_B}=\frac{U_B^2}{S_B}=16.02756\ \Omega .
\tag{7}\label{eq:f03-base}
$$

按式 $\eqref{eq:f03-base}$，从 [case33bw 原始数据](https://github.com/MATPOWER/matpower/blob/master/data/case33bw.m) 取第一条线和节点 2。

| 原始物理量 | 换算 | 标幺值 |
| --- | --- | --- |
| 线路 $1\to2$ | $(0.0922+j0.0470)/16.02756$ | $0.00575259+j0.00293245$ |
| 节点 2 三相负载 | $(100+j60)/10\,000$ | $0.010+j0.006$ |

把式 $\eqref{eq:f03-abc}$ 两端除以 $S_B=3(U_B/\sqrt3)I_B$。逐项写出分母，

$$
\frac{\overline S_{3\phi}}{S_B}
=\frac{\overline U_{AN}}{U_B/\sqrt3}
\left(\frac{\overline I_A}{I_B}\right)^* .
\tag{8}\label{eq:f03-pu}
$$

式 $\eqref{eq:f03-pu}$ 左侧用了三相总功率，右侧用了单相电压、电流。10 MVA 在这里是一把换算用的尺子，实际负载可以远小于它。三倍因子抵消后，标幺形式可以直接写 $\overline S=\overline U\overline I^*$。此处电压沿用相电压相角。

{% note warning %}
**单位检查**　手抄原始表时，线路为 Ω，负载为 kW、kvar。用 MATPOWER 的 loadcase 读入后，线路已经是标幺值，负载是 MW、Mvar。手写标幺程序时，后者还需除以实际 baseMVA。直接调用 runpf 时保持载入格式。
{% endnote %}

**本单元交付**　一张交点图和一张能正反换算的基准表。用 0.020 p.u. 反算出 200 kW，用 0.95 p.u. 反算出 12.027 kV。

---

上一单元 [02 串联 RLC、复功率与无功补偿](/posts/Power_Systems/Circuit_Theory/Flow_2_Rlc/) · [学习路线](/posts/Power_Systems/Circuit_Theory/Flow_0_Roadmap/) · 下一单元 [04 两节点交流潮流与三节点递推](/posts/Power_Systems/Circuit_Theory/Flow_4_Buses/)
