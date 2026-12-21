---
title: 潮流自学 · 02 串联 RLC、复功率与无功补偿
date: 2026-12-20 00:57:00
categories: [电力系统, 电路理论]
tags: [潮流自学, 潮流计算, 复功率]
permalink: posts/Power_Systems/Circuit_Theory/Flow_2_Rlc/
local_assets: [flow-lab.html]
math: true
---

先从元件参数求相角，再由相角算功率。最后保持负载端电压不变，测算补偿前后的线路电流。

<!-- more -->

[返回路线总览](/posts/Power_Systems/Circuit_Theory/Flow_0_Roadmap/)　·　第 2 单元 / 共 8 单元

## 例 04　电感、电容各差 90°，整个回路可以只差 36.87°

在负载端直接施加 200 V、50 Hz 正弦电压。先画一个串联 RLC 回路，所有元件流过同一电流。下标 $L$ 表示整个负载，单独的 $L$ 表示电感量。用电流作为画图参考，电阻电压向右、电感电压向上、电容电压向下。

$$
Z_L=R_L+j\left(\omega L-\frac1{\omega C}\right),\quad
\overline I_L=\frac{\overline U_L}{Z_L},\qquad \omega=2\pi f .
\tag{1}\label{eq:f02-z}
$$

**先用微积分看懂电抗。** 电感满足 $u_{\rm ind}=L\,\mathrm di/\mathrm dt$，电容满足 $i_{\rm cap}=C\,\mathrm du/\mathrm dt$。对余弦求导会乘以 $\omega$ 并使相位前移 90°。在相量中，这等价于乘 $j\omega$。于是电感阻抗是 $j\omega L$，电容阻抗是 $1/(j\omega C)$。代入时用 $\omega=2\pi f$，电感量用 H，电容量用 F。

### 元件的相角如何合成

阻抗是同频正弦稳态下电压相量与电流相量的比。实部 $R_L$ 为电阻，虚部 $X_L=\omega L-1/(\omega C)$ 为电抗，都以 Ω 计。串联时电流相同，KVL 要求三个电压相量相加，所以三个阻抗相加。将式 $\eqref{eq:f02-z}$ 画成直角三角形，

$$
I_L=\frac{U_L}{\sqrt{R_L^2+X_L^2}},\qquad
\varphi=\theta_u-\theta_i=\arctan\frac{X_L}{R_L}\quad (R_L>0).
\tag{2}\label{eq:f02-angle}
$$

由式 $\eqref{eq:f02-angle}$，改变电感、电容或频率，就能连续改变相角。$X_L>0$ 时电压超前电流，$X_L<0$ 时电流超前电压。纯电感、纯电容的 ±90° 是两个特例。

**分三次接入。** 取 $R_L=6.4\ \Omega$，$L=4.8/\omega$ H。没有接入的元件用导线代替，阻抗取零。

| 接法 | 总阻抗 / Ω | $I_L$ / A | 电流相对负载端电压 |
| --- | --- | ---: | --- |
| 仅电阻 | 6.4 | 31.25 | 同相 |
| 串联电感 | $6.4+j4.8$ | 25 | 滞后约 36.87° |
| 再串入 $C=1/(4.8\omega)$ F | 6.4 | 31.25 | 同相 |

由式 $\eqref{eq:f02-z}$ 可知，串联谐振时电感和电容的电压相量相互抵消。各自两端仍有 $31.25\times4.8=150$ V。若将电容量减半，容抗的绝对值加倍，$X_L=4.8-9.6=-4.8\ \Omega$，电流变成超前 36.87°。

## 例 05　用功率三角形解释电流为什么变大

### 从一周期的能量得到有功功率

规定电流从电压正端流入负载。正的瞬时功率表示负载接收能量，负值表示负载向外返还能量。设电压、电流初相分别为 $\alpha,\beta$，相角差 $\varphi=\alpha-\beta$。将例 03 的还原公式代入 $p_L=u_Li_L$，用积化和差得

$$
\begin{aligned}
p_L(t)&=2U_L I_L\cos(\omega t+\alpha)\cos(\omega t+\beta)\\
&=U_L I_L\cos\varphi+U_L I_L\cos(2\omega t+\alpha+\beta),\\
E_T&=\int_0^T p_L(t)\,\mathrm dt,\qquad
P_L=\frac{E_T}{T}=U_L I_L\cos\varphi .
\end{aligned}
\tag{3}\label{eq:f02-p}
$$

式 $\eqref{eq:f02-p}$ 的第二项在一个电压周期内走完两个完整周期，正负面积抵消。剩余的平均值 $P_L$ 是单位时间内净吸收的能量，可用于发热、做机械功等。两个正弦量各自的平均值都是零，**先相乘再平均**才能得到这个结果。

### 电流为什么取共轭

$\overline U_L=U_Le^{j\alpha}$，$\overline I_L=I_Le^{j\beta}$。普通乘积的相角为 $\alpha+\beta$。如果把两根箭头一起转过 20°，这个和会增加 40°，但两条波形的相对位置没有变。取电流共轭后得到相角差，恰好让实部等于刚算出的有功功率。

$$
\begin{aligned}
\overline S_L&=\overline U_L\overline I_L^*
=U_L I_L(\cos\varphi+j\sin\varphi)=P_L+jQ_L,\\
S_L&=\lvert\overline S_L\rvert=U_LI_L
=\sqrt{P_L^2+Q_L^2},\qquad \cos\varphi=P_L/S_L .
\end{aligned}
\tag{4}\label{eq:f02-s}
$$

也可以用线性代数核对。$(a+jb)(c-jd)=(ac+bd)+j(bc-ad)$，实部是两个向量 $(a,b)$ 和 $(c,d)$ 的内积。若把电压放在实轴上，滞后的电流箭头向下，取共轭后功率三角形的竖边向上。

| 量 | 读图方法 | 单位与含义 |
| --- | --- | --- |
| 有功 $P_L$ | 水平投影 | W，平均净吸收功率 |
| 无功 $Q_L$ | 有符号的竖直投影 | var，感性为正，容性为负 |
| 视在功率 $S_L$ | 斜边长度 | VA，给定电压时决定电流有效值 |
| 复功率 $\overline S_L$ | 原点到 $(P_L,Q_L)$ 的箭头 | VA，同时记录两项功率 |

### 无功在一个周期内做了什么

取 $\alpha=0$ 展开式 $\eqref{eq:f02-p}$ 的两倍频项，

$$
p_L(t)=P_L(1+\cos 2\omega t)+Q_L\sin 2\omega t .
\tag{5}\label{eq:f02-time}
$$

式 $\eqref{eq:f02-time}$ 中，$Q_L$ 乘的正弦项每周期净面积为零。即使 $Q_L=0$，纯电阻的瞬时功率也会起伏，但始终非负。要理解能量返回的过程，单看理想电感或电容。由元件的微分关系，

$$
p_{\rm ind}=Li\frac{\mathrm di}{\mathrm dt}
=\frac{\mathrm d}{\mathrm dt}\left(\frac12Li^2\right),\qquad
p_{\rm cap}=Cu\frac{\mathrm du}{\mathrm dt}
=\frac{\mathrm d}{\mathrm dt}\left(\frac12Cu^2\right).
\tag{6}\label{eq:f02-store}
$$

式 $\eqref{eq:f02-store}$ 括号中是磁场能量和电场能量，单位 J。储能增加时元件吸收功率，减少时返还功率，周期末回到原值。以单个理想电感为例，最大储能 $W_{\max}=L(\sqrt2 I)^2/2=LI^2$，故 $Q=\omega LI^2=\omega W_{\max}$。这个关系针对单个理想储能元件，无功本身的单位是 var。串联谐振时两种无功还能抵消，元件内部仍有储能。

### 两组数字，画出相同形状的三角形

1. **讲义给定负载端 220 V。** 取 $\overline I_L=8-j6$ A，按式 $\eqref{eq:f02-s}$ 得 $220(8+j6)=1760+j1320$ VA。$I_L=10$ A，$S_L=2200$ VA，功率因数 0.8。50 Hz 时一个周期净吸收 $1760\times0.02=35.2$ J。
2. **例 04 的第二行。** 负载端 200 V，$\overline I_L=20-j15$ A。复功率为 $4000+j3000$ VA，视在功率 5 kVA。将三条边分别除以 1000，得到熟悉的 4、3、5。若在 200 V 下只传送 4 kW 有功，功率因数为 1，电流只需 20 A。

下面固定负载端 220 V、10 A，改变相角差，相当于改变阻抗的方向并保持其模为 22 Ω。试选 54°，应读到约 1293 W 和 1780 var。再改为 −54°，观察哪些量反号。曲线低于零的时间段表示能量回送。

<iframe src="./flow-lab.html?power" title="相角差、瞬时功率与功率三角形" loading="lazy" style="width:100%;height:390px;border:0"></iframe>

## 例 06　就地补偿可以降损，过量补偿又会增大电流

保持原负载 $P_L=4$ kW、$Q_L=3$ kvar 和 $U_L=200$ V。在负载旁并联一个理想无功补偿器，注入量为 $q$。为隔离无功的影响，允许电源电压调整，线路电阻为 1 Ω。

$$
Q_{\rm net}=Q_L-q,\qquad
I_\ell=\frac{\sqrt{P_L^2+Q_{\rm net}^2}}{U_L}.
\tag{7}\label{eq:f02-q}
$$

### 补偿支路改变哪一段电流

以负载端电压为实轴，原负载电流为 $(P_L-jQ_L)/U_L$。并联支路两端电压相同，理想补偿器向节点注入 $q$，按吸收方向其复功率为 $-jq$，电流为 $jq/U_L$。在分支处应用 KCL，再对电流取模，

$$
\overline I_\ell=\overline I_L+\overline I_{\rm cap}
=\frac{P_L-j(Q_L-q)}{U_L},\qquad
P_{\rm loss}=R_\ell\frac{P_L^2+(Q_L-q)^2}{U_L^2}.
\tag{8}\label{eq:f02-loss}
$$

按式 $\eqref{eq:f02-loss}$，先验算 220 V 的例子。取 $q=1320$ var 时，$8-j6$ A 加上 $j6$ A，线路只需送 8 A。1 Ω 线路的发热从 100 W 减到 64 W。若 $q=2640$ var，电流变成 $8+j6$ A，线损回到 100 W。

### 回到 200 V、4 kW 的负载

将功率统一为 W、var 后代入式 $\eqref{eq:f02-q}$。补偿器有单独支路，负载本身的电流 $I_L$ 仍为 25 A。

| $q$ / kvar | $Q_{\rm net}$ / kvar | $I_\ell$ / A | 线路损耗 / W |
| ---: | ---: | ---: | ---: |
| 0 | 3 | 25 | 625 |
| 3 | 0 | 20 | 400 |
| 6 | −3 | 25 | 625 |

[功率三角形实验](/posts/Power_Systems/Circuit_Theory/Circuit_demo/circuit-power.html)的滑轨表示端口净无功。在实验中依次选 +3、0、−3。图中把整个并联组合看作一个等效负载，故图中标为 $Q_L$ 的量对应本例的 $Q_{\rm net}$。

{% note success %}
**本单元交付**　画一张电压相量图和一张功率三角形，再交一张补偿前后对照表。说明为什么线路电流会变，原负载电流却不变。以后做潮流时会改为固定电源端电压，届时负载端电压也要重算。
{% endnote %}

---

上一单元 [01 从电路守恒到交流相量](/posts/Power_Systems/Circuit_Theory/Flow_1_Phasors/) · [学习路线](/posts/Power_Systems/Circuit_Theory/Flow_0_Roadmap/) · 下一单元 [03 负载模型、平衡三相与标幺值](/posts/Power_Systems/Circuit_Theory/Flow_3_Models/)
