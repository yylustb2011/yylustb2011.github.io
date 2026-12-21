我仔细看了《潮流计算与最优潮流_18课学习手册.pdf》的第 2～6 页。你的这些问题涉及电力系统分析的物理基础，尤其是**电压关系、功率守恒、交流电的复数表达以及三相电路的单相等效**。

下面按照 PDF 页码逐一展开，尽可能从微积分和线性代数出发进行推导。

# **一、第 2 页：直流电路与守恒关系**

## **1. 如何理解&#x20;**\\(U=220-1\times20\\)**？**

电源电压

# **220 V**

线路压降

# **20 V**

负荷电压

# **200 V**

为了把物理意义表达得更加清楚，重新定义符号。

| 对象    | 符号                      | 数值    |
| ----- | ----------------------- | ----- |
| 电源电压  | \\(U_s\\)               | 220 V |
| 线路电阻  | \\(R\_\ell\\)           | 1 Ω   |
| 线路电压降 | \\(U\_\ell=R\_\ell I\\) | 20 V  |
| 负荷电阻  | \\(R_L\\)               | 10 Ω  |
| 负荷电压  | \\(U_L\\)               | 200 V |
| 回路电流  | \\(I\\)                 | 20 A  |

手册中的公式可以更清晰地写成

\\[ \underbrace{U_L}\_{\text{负荷电压}} = \underbrace{U_s}\_{\text{电源电压}} - \underbrace{R\_\ell I}\_{\text{线路压降}}. \\]

也可以写成

\\[ \boxed{U_s=U\_\ell+U_L} \\]

代入数值，

\\[ \boxed{220=20+200} \\]

### **满足什么守恒关系？**

这就是**基尔霍夫电压定律（Kirchhoff's Voltage Law，KVL）**。

沿一个闭合回路，各段电压的代数和等于零。

\\[ \boxed{\sum\_{k\in\text{回路}}U_k=0} \\]

本例中，

\\[ U_s-U\_\ell-U_L=0. \\]

从能量角度理解，1 V 等于 1 J/C。假设有 1 C 电荷经过整个回路。

- 电源提供 220 J 能量。
- 线路消耗 20 J 能量。
- 负荷消耗 200 J 能量。

所以电压定律可以从单位电荷的能量收支角度理解。

## **2. 如何理解&#x20;**\\(4400=4000+400\\)**？**

电压关系为

\\[ U_s=U_L+R\_\ell I. \\]

由于这是串联电路，各部分电流相同，所以两边同时乘以电流 \\(I\\)。

\\[ U_sI=U_LI+R\_\ell I^2. \\]

根据功率定义 \\(P=UI\\)，得到

\\[ \boxed{ P_s=P_L+P\_\ell } \\]

其中

| 对象     | 功率表达式                     | 数值     |
| ------ | ------------------------- | ------ |
| 电源提供功率 | \\(P_s=U_sI\\)            | 4400 W |
| 负荷消耗功率 | \\(P_L=U_LI\\)            | 4000 W |
| 线路损耗功率 | \\(P\_\ell=R\_\ell I^2\\) | 400 W  |

### **电源功率的分配**

电源提供

**4 400 W**

4 000 W

负荷消耗 90.91%线路损耗 9.09%

### **满足什么守恒关系？**

满足**功率平衡关系**，其物理基础是能量守恒定律。

在 1 秒钟内，

- 电源提供 4400 J 能量。
- 负荷消耗 4000 J 能量。
- 线路发热消耗 400 J 能量。

### **电压定律与功率平衡的联系**

\\[ \underbrace{U_s=U_L+R\_\ell I}\_{\text{基尔霍夫电压定律}} \\]

两边乘以 \\(I\\)，得到

\\[ \underbrace{U_sI=U_LI+R\_\ell I^2}\_{\text{功率平衡}}. \\]

这个推导非常重要。后续整个 IEEE 33 节点系统的有功功率平衡仍然遵循

\\[ \boxed{ \sum_i P_i^G = \sum_i P_i^L+ \sum\_{(i,j)\in\mathcal E}P\_{ij}^{\mathrm{loss}} } \\]

# **二、第 3 页：恒功率负荷与非线性方程**

## **1. 为什么可以得到二次方程？**

现在负荷是一个恒功率负荷。

\\[ P_L=4000\ \mathrm W. \\]

电源电压和线路电阻依旧分别为

\\[ U_s=220\ \mathrm V,\qquad R\_\ell=1\ \Omega. \\]

我们有两个基本方程。

**方程 1：基尔霍夫电压定律**

\\[ U_s=U+R\_\ell I. \tag{1} \\]

**方程 2：恒功率负荷条件**

\\[ P_L=UI. \tag{2} \\]

已知量是 \\(U_s,R\_\ell,P_L\\)，未知量是负荷电压 \\(U\\) 和电流 \\(I\\)。

由式（2），

\\[ I=\frac{P_L}{U}. \\]

代入式（1），

\\[ U_s=U+\frac{R\_\ell P_L}{U}. \\]

所以

\\[ U=U_s-\frac{R\_\ell P_L}{U}. \\]

因为本例中 \\(P_L>0\\)，有 \\(U\ne0\\)，两边同乘 \\(U\\)，

\\[ U^2=U_sU-R\_\ell P_L. \\]

移项得到

\\[ \boxed{U^2-U_sU+R\_\ell P_L=0.} \\]

代入数值便得到手册中的方程。

\\[ \boxed{U^2-220U+4000=0}. \\]

## **2. 二次方程的三个项分别代表什么？**

为了保持物理单位的严谨性，应写成

\\[ \underbrace{U^2}\_{\mathrm{V}^2} - \underbrace{U_sU}\_{\mathrm{V}^2} + \underbrace{R\_\ell P_L}\_{\mathrm{V}^2} =0. \\]

| 数学项               | 所涉及的物理量       | 单位 |
| ----------------- | ------------- | -- |
| \\(U^2\\)         | 负荷端电压的平方      | V² |
| \\(U_sU\\)        | 电源电压与负荷端电压的乘积 | V² |
| \\(R\_\ell P_L\\) | 线路电阻与负荷功率的乘积  | V² |

特别需要注意，**这三个项不能分别解释为负荷功率、电源功率和线路损耗**。它们是将电压方程进行代数变换后得到的三项。

例如 \\(4000\\) 这一项虽然和负荷功率的数值一样，但其完整表达式为

\\[ R\_\ell P_L =1\ \Omega\times4000\ \mathrm W =4000\ \mathrm{V}^2. \\]

## **3. 这个方程背后满足什么守恒关系？**

仍然满足基尔霍夫电压定律和功率平衡。

把二次方程重新整理，

\\[ U(U_s-U)=R\_\ell P_L. \\]

因此

\\[ \boxed{ P_L=\frac{U(U_s-U)}{R\_\ell} } \\]

注意到

\\[ I=\frac{U_s-U}{R\_\ell}, \\]

所以右边正好等于 \\(UI\\)，即负荷吸收的功率。

### **交互实验：负荷功率与潮流方程的解**

恒功率负荷

### **7.6 kW**

低电压解

# **42.92 V**

线路电流 177.08 A线路损耗 31.358 kW

高电压解

# **177.08 V**

线路电流 42.92 A线路损耗 1.842 kW

恢复手册中的 4000 W 算例

对于两个电压解，分别验证电压关系和功率平衡。

| 物理量    | 高电压解   | 低电压解    |
| ------ | ------ | ------- |
| 负荷电压   | 200 V  | 20 V    |
| 电流     | 20 A   | 200 A   |
| 线路压降   | 20 V   | 200 V   |
| 电源提供功率 | 4400 W | 44000 W |
| 负荷消耗功率 | 4000 W | 4000 W  |
| 线路功率损耗 | 400 W  | 40000 W |

两个解都满足电压定律。

\\[ 220=20+200 \\]

\\[ 220=200+20 \\]

两个解也都满足功率平衡。

\\[ 4400=400+4000 \\]

\\[ 44000=40000+4000 \\]

这也说明一个重要事实，潮流方程存在数学解，并不代表这个解符合实际运行要求。

# **三、第 4 页：交流电的有效值与复功率**

## **1. 什么叫有效值？**

假设交流电流为

\\[ i(t)=I_m\cos(\omega t), \\]

其中

- \\(i(t)\\) 是随时间变化的瞬时电流。
- \\(I_m\\) 是电流峰值。
- \\(\omega=2\pi f\\) 是角频率。
- \\(f\\) 是频率。
- \\(T=1/f\\) 是周期。

为什么需要定义一个有效值？

因为一个交流电流在完整周期内的平均值为零。

\\[ \frac1T\int_0^T i(t)\\,\mathrm dt=0. \\]

但交流电流经过电阻时，会产生热量。

电阻的瞬时发热功率为

\\[ p(t)=Ri^2(t). \\]

因此一周期内的平均发热功率为

\\[ \overline P = \frac1T\int_0^T Ri^2(t)\\,\mathrm dt. \\]

假设存在一个大小恒定的直流电流 \\(I\_{\mathrm{rms}}\\)，使其产生完全相同的平均发热功率。

\\[ RI\_{\mathrm{rms}}^2 = \frac1T\int_0^T Ri^2(t)\\,\mathrm dt. \\]

两边消去 \\(R\\)，得到

\\[ I\_{\mathrm{rms}}^2 = \frac1T\int_0^T i^2(t)\\,\mathrm dt. \\]

所以

\\[ \boxed{ I\_{\mathrm{rms}} = \sqrt{\frac1T\int_0^T i^2(t)\\,\mathrm dt} } \\]

这就是有效值（Root Mean Square，RMS）的定义。

### **有效值的三个计算步骤**

第一步 · 原始正弦波第二步 · 对瞬时值平方第三步 · 对平均值开平方

\\[ \sqrt{0.5}\approx0.7071 \\]

归一化正弦波的峰值为 1，有效值约为 0.7071。

## **2. 为什么正弦波有效值等于峰值除以&#x20;**\\(\sqrt2\\)**？**

由定义，

\\[ I\_{\mathrm{rms}} = \sqrt{\frac1T\int_0^T I_m^2\cos^2(\omega t)\\,\mathrm dt}. \\]

将常数提出积分符号，

\\[ I\_{\mathrm{rms}} = I_m\sqrt{\frac1T\int_0^T\cos^2(\omega t)\\,\mathrm dt}. \\]

利用三角恒等式

\\[ \cos^2 x=\frac{1+\cos(2x)}2. \\]

所以

\\[ \begin{aligned} \frac1T\int_0^T\cos^2(\omega t)\\,\mathrm dt &=\frac1{2T}\int_0^T [1+\cos(2\omega t)]\\,\mathrm dt\\\ &=\frac12+ \frac1{4\omega T} [\sin(2\omega t)]\_0^T\\\ &=\frac12. \end{aligned} \\]

最后一步是因为 \\(\omega T=2\pi\\)，于是

\\[ \sin(2\omega T)=\sin(4\pi)=0. \\]

因此

\\[ \boxed{I\_{\mathrm{rms}}=\frac{I_m}{\sqrt2}}. \\]

电压同理，

\\[ \boxed{U\_{\mathrm{rms}}=\frac{U_m}{\sqrt2}}. \\]

### **手册中的具体案例**

手册中给出的交流电压为

\\[ u(t)=220\sqrt2\cos(100\pi t). \\]

对应的物理量为

| 参数      | 数值                             |
| ------- | ------------------------------ |
| 电压峰值    | \\(220\sqrt2\approx311.13\\) V |
| 电压有效值   | 220 V                          |
| 电压最小瞬时值 | −311.13 V                      |
| 电压最大瞬时值 | 311.13 V                       |
| 周期      | 0.02 s                         |
| 频率      | 50 Hz                          |

交流电压有效值

### **220 V**

电压峰值

### **311.13 V**

有效值

### **220 V**

以后手册中出现的交流电压、电流相量，其模长都采用有效值。

## **3.&#x20;**\\(S=VI^\*\\)**&#x20;与功率三角形有什么关系？**

假设电压和电流相量分别表示为

\\[ V=|V|e^{j\alpha}, \\]

\\[ I=|I|e^{j\beta}. \\]

电流的共轭复数为

\\[ I^\*=|I|e^{-j\beta}. \\]

因此

\\[ \begin{aligned} S&=VI^\*\\\ &=|V||I|e^{j(\alpha-\beta)}\\\ &=|V||I|\cos(\alpha-\beta)\\\ &\quad+j|V||I|\sin(\alpha-\beta). \end{aligned} \\]

定义电压与电流的相角差

\\[ \varphi=\alpha-\beta. \\]

于是

\\[ \boxed{ \begin{aligned} P&=\operatorname{Re}(S)=|V||I|\cos\varphi,\\\ Q&=\operatorname{Im}(S)=|V||I|\sin\varphi,\\\ |S|&=|V||I|. \end{aligned} } \\]

将复功率 \\(S=P+jQ\\) 画在复平面上，就是功率三角形。

| 水平直角边 | \\(P=\|V\|\|I\|\cos\varphi\\) |
| ----- | ----------------------------- |
| 竖直直角边 | \\(Q=\|V\|\|I\|\sin\varphi\\) |
| 斜边    | \\(\|S\|=\|V\|\|I\|\\)        |

根据勾股定理，

\\[ \boxed{|S|^2=P^2+Q^2}. \\]

需要区分两种向量图。

| 向量图      | 向量内容         | 所在平面     |
| -------- | ------------ | -------- |
| 电压、电流相量图 | \\(V,I\\)    | 电压或电流复平面 |
| 功率三角形    | \\(S=P+jQ\\) | 复功率平面    |

二者通过 \\(S=VI^\*\\) 建立联系。

# **四、第 5 页：深入理解有功、无功和视在功率**

## **1. 为什么两个正弦波相乘取平均等于有功功率？**

设电压、电流的有效值分别为 \\(|V|\\) 和 \\(|I|\\)，相角为 \\(\alpha,\beta\\)。

其时域表达式为

\\[ v(t)=\sqrt2|V|\cos(\omega t+\alpha), \\]

\\[ i(t)=\sqrt2|I|\cos(\omega t+\beta). \\]

瞬时功率定义为

\\[ p(t)=v(t)i(t). \\]

代入得到

\\[ p(t)=2|V||I| \cos(\omega t+\alpha) \cos(\omega t+\beta). \\]

利用积化和差公式，

\\[ 2\cos A\cos B=\cos(A-B)+\cos(A+B). \\]

所以

\\[ \boxed{ \begin{aligned} p(t)=&|V||I|\cos(\alpha-\beta)\\\ &+|V||I|\cos(2\omega t+\alpha+\beta). \end{aligned}} \\]

这个表达式由一个恒定项和一个以两倍频率振荡的项组成。

计算瞬时功率在一周期内的平均值，

\\[ P=\frac1T\int_0^T p(t)\\,\mathrm dt. \\]

由于振荡项的周期平均值为零，因此

\\[ \boxed{ P=|V||I|\cos(\alpha-\beta). } \\]

这就是有功功率公式的微积分推导。

## **2. 为什么有功功率是一周期内实际消耗的平均功率？**

瞬时功率 \\(p(t)\\) 表示单位时间内的瞬时能量传递速率。

从 \\(t=0\\) 到 \\(t=T\\) 的净能量传递为

\\[ E=\int_0^T p(t)\\,\mathrm dt. \\]

所以

\\[ \boxed{P=\frac ET}. \\]

例如手册中，

\\[ P=1760\ \mathrm W,\qquad T=0.02\ \mathrm s. \\]

负荷在一个周期内净吸收的能量为

\\[ E=PT=1760\times0.02=35.2\ \mathrm J. \\]

在电阻、照明设备、电机等负荷中，有功功率可以转换成热能、光能、机械能等。

## **3. 如何理解无功功率？**

首先考虑一个理想电感 \\(L\\)。

其电压和电流满足

\\[ v(t)=L\frac{\mathrm di(t)}{\mathrm dt}. \\]

电感吸收的瞬时功率为

\\[ p(t)=Li(t)\frac{\mathrm di(t)}{\mathrm dt}. \\]

根据微积分中的链式法则，

\\[ p(t)=\frac{\mathrm d}{\mathrm dt} \left(\frac12Li^2(t)\right). \\]

这里的

\\[ \boxed{W_L(t)=\frac12Li^2(t)} \\]

就是电感磁场中的储能。

因此，电感在一个周期内净吸收的能量为

\\[ \begin{aligned} E_L&=\int_0^T p(t)\\,\mathrm dt\\\ &=W_L(T)-W_L(0)\\\ &=0. \end{aligned} \\]

最后一步是因为周期稳态下储能在周期开始和结束时相同。

虽然净能量消耗为零，但周期内确实发生了能量的传递：

- \\(p(t)>0\\) 时，电感吸收能量并储存在磁场中。
- \\(p(t)<0\\) 时，电感释放储存的能量，将其送回外部电路。

理想电容也有类似性质，其电场储能为

\\[ W_C(t)=\frac12Cv^2(t). \\]

同样满足

\\[ p(t)=\frac{\mathrm dW_C(t)}{\mathrm dt}. \\]

**无功功率&#x20;**\\(Q\\)**&#x20;描述正弦稳态中这类往返能量交换的规模。**

对于单个理想电感或电容，还有

\\[ |Q|=\omega W\_{\max}. \\]

其中 \\(W\_{\max}\\) 是最大储能。

单位为 var，用来区别于表示平均净能量传递速率的 W。

## **4. 同时观察有功、无功和瞬时功率**

令电压相角为零，电流滞后电压 \\(\varphi\\)。

则

\\[ v(t)=\sqrt2|V|\cos\omega t, \\]

\\[ i(t)=\sqrt2|I|\cos(\omega t-\varphi). \\]

瞬时功率可以写为

\\[ \boxed{ p(t)=P+P\cos(2\omega t)+Q\sin(2\omega t) } \\]

其中

\\[ P=|V||I|\cos\varphi, \\]

\\[ Q=|V||I|\sin\varphi. \\]

下面可以改变电压与电流的相角差，观察它们之间的关系。

### **交流电压、电流与功率交互实验**

固定电压有效值 220 V，电流有效值 10 A，频率 50 Hz。

电流滞后角 φ

### **54.00°**

纯电阻手册案例纯电感纯电容

电压 / 平均功率虚线

电流

能量送回电源

有功 P

## **1293 W**

无功 Q

## **1780 var**

视在功率

## **2200 VA**

建议重点观察四种情况。

| 负荷类型    | 相角差    | 有功 \\(P\\) | 无功 \\(Q\\) |
| ------- | ------ | ---------- | ---------- |
| 纯电阻     | 0°     | 2200 W     | 0          |
| 电阻与感性负荷 | 36.87° | 1760 W     | 1320 var   |
| 纯电感     | 90°    | 0          | 2200 var   |
| 纯电容     | −90°   | 0          | −2200 var  |

纯电感和纯电容的瞬时功率曲线均有正负部分，并且在一个周期内正负面积恰好抵消。

## **5. 为什么视在功率能反映设备承载的电流大小？**

根据复功率定义，

\\[ |S|=|VI^\*|=|V||I|. \\]

因此

\\[ \boxed{|I|=\frac{|S|}{|V|}}. \\]

进一步利用功率三角形，

\\[ \boxed{|I|=\frac{\sqrt{P^2+Q^2}}{|V|}}. \\]

对于给定电压，设备承载的电流同时受有功和无功影响。

例如固定负荷端电压为 220 V，固定有功功率为 1760 W，改变无功功率。

### **无功功率为什么会增加线路损耗？**

固定有功 1760 W，负荷电压 220 V，线路电阻 1 Ω。

净无功

### **0 var**

视在功率

## **1760 VA**

线路电流

## **8.00 A**

线路损耗

## **64.00 W**

将无功全部补偿为零

线路有功损耗为

\\[ P\_{\mathrm{loss}}=R|I|^2. \\]

代入上一公式得到

\\[ \boxed{ P\_{\mathrm{loss}} = R\frac{P^2+Q^2}{|V|^2} }. \\]

这条公式对于理解未来的潮流优化非常重要。

它直接揭示了在固定有功和电压的情况下，无功补偿为什么能够降低线路损耗。

## **6. 为什么复功率要使用电流的共轭？**

对比两种复数乘法。

普通复数乘法为

\\[ VI=|V||I|e^{j(\alpha+\beta)}. \\]

使用电流共轭时，

\\[ VI^\*=|V||I|e^{j(\alpha-\beta)}. \\]

前面已经通过积分证明，有功功率取决于电压与电流的相角差 \\(\alpha-\beta\\)。

因此我们采用

\\[ \boxed{S=VI^\*} \\]

使复功率的实部恰好等于有功，虚部对应采用负荷吸收方向约定的无功。

从线性代数角度也可以理解这一点。

设

\\[ V=a+jb,\qquad I=c+jd. \\]

那么

\\[ \begin{aligned} VI^\* &=(a+jb)(c-jd)\\\ &=(ac+bd)+j(bc-ad). \end{aligned} \\]

因此

\\[ P=ac+bd = \begin{bmatrix}a\\\b\end{bmatrix}^{\\!T} \begin{bmatrix}c\\\d\end{bmatrix}. \\]

也就是说，**有功功率在数学上就是电压相量与电流相量对应二维实向量的内积。**

# **五、第 6 页：三相交流电的物理含义**

这一部分比较重要，因为后续 IEEE 33 节点系统使用的是对称三相系统的单相等效模型。

## **1. 什么是中性点？**

三相电源通常可以等效表示为三个正弦交流电压源。

将三个电压源的一端连接在同一个点，这个公共连接点称为中性点，记为 \\(N\\)。

这种连接方式叫作星形连接，也称为 Y 形连接。

### **三相电源的星形连接**

### **中性点的时域电压如何表示？**

电压总是两个点之间的电势差，因此必须先选取一个参考点。

若选择中性点 \\(N\\) 为电势参考点，则可以定义

\\[ \boxed{v_N(t)=0}. \\]

这里的零表示相对于所选参考点的电势为零。

如果中性点实际接地，在理想接地条件下，也可以将其对地电压视为零。对于未接地或中性点发生偏移的系统，中性点对地电压可能不为零。

## **2. 三个相电压的时域和相量表达式是什么？**

选择 A 相为相角参考，假设三相对称，并且相序为 ABC。

设 \\(U\\) 表示各相电压的有效值。

**时域表达式**

\\[ \boxed{ \begin{aligned} v\_{AN}(t)&=\sqrt2U\cos(\omega t),\\\ v\_{BN}(t)&=\sqrt2U\cos(\omega t-120^\circ),\\\ v\_{CN}(t)&=\sqrt2U\cos(\omega t+120^\circ). \end{aligned}} \\]

**相量表达式**

\\[ \boxed{ \begin{aligned} V\_{AN}&=Ue^{j0}=U\angle0^\circ,\\\ V\_{BN}&=Ue^{-j120^\circ}=U\angle-120^\circ,\\\ V\_{CN}&=Ue^{j120^\circ}=U\angle120^\circ. \end{aligned}} \\]

两个表达形式通过下式建立联系。

\\[ \boxed{ v\_{kN}(t)= \sqrt2\operatorname{Re} \left(V\_{kN}e^{j\omega t}\right). } \\]

### **三相交流电的旋转相量与时域波形**

旋转电角度 ωt

### **82°**

A 相瞬时值

### **1.439 kV**

B 相瞬时值

### **8.146 kV**

C 相瞬时值

### **-9.584 kV**

拖动滑块，三个旋转向量始终相差 120°。其在实轴上的投影对应归一化的瞬时电压。

三相对称还意味着

\\[ V\_{AN}+V\_{BN}+V\_{CN}=0, \\]

以及任意时刻

\\[ v\_{AN}(t)+v\_{BN}(t)+v\_{CN}(t)=0. \\]

这个性质在后面的单相等效中非常有用。

## **3. 什么是线电压？三相电有几个线电压？**

相电压是相线与中性点之间的电压。

线电压则是任意两条相线之间的电压。

| 测量位置  | 相电压              | 线电压              |
| ----- | ---------------- | ---------------- |
| A 与 N | \\(v\_{AN}(t)\\) |                  |
| B 与 N | \\(v\_{BN}(t)\\) |                  |
| C 与 N | \\(v\_{CN}(t)\\) |                  |
| A 与 B |                  | \\(v\_{AB}(t)\\) |
| B 与 C |                  | \\(v\_{BC}(t)\\) |
| C 与 A |                  | \\(v\_{CA}(t)\\) |

所以通常选取三个线电压 \\(AB,BC,CA\\)。反方向电压仅需改变正负号，例如 \\(v\_{BA}=-v\_{AB}\\)。

三个线电压的时域表达式分别为

\\[ \boxed{ \begin{aligned} v\_{AB}(t)&=v\_{AN}(t)-v\_{BN}(t),\\\ v\_{BC}(t)&=v\_{BN}(t)-v\_{CN}(t),\\\ v\_{CA}(t)&=v\_{CN}(t)-v\_{AN}(t). \end{aligned}} \\]

对应的相量关系为

\\[ \boxed{ \begin{aligned} V\_{AB}&=V\_{AN}-V\_{BN},\\\ V\_{BC}&=V\_{BN}-V\_{CN},\\\ V\_{CA}&=V\_{CN}-V\_{AN}. \end{aligned}} \\]

## **4. 为什么线电压有效值是相电压有效值的&#x20;**\\(\sqrt3\\)**&#x20;倍？**

可以从两个角度推导。

### **方法一：复数运算**

已知

\\[ V\_{AN}=U, \\]

\\[ V\_{BN}=Ue^{-j120^\circ}. \\]

利用欧拉公式，

\\[ \begin{aligned} V\_{BN} &=U(\cos(-120^\circ)+j\sin(-120^\circ))\\\ &=-\frac U2-j\frac{\sqrt3U}{2}. \end{aligned} \\]

因此

\\[ \begin{aligned} V\_{AB}&=V\_{AN}-V\_{BN}\\\ &=U+\frac U2+j\frac{\sqrt3U}{2}\\\ &=\frac32U+j\frac{\sqrt3}{2}U. \end{aligned} \\]

取模得到

\\[ \begin{aligned} |V\_{AB}| &=\sqrt{\left(\frac32U\right)^2+ \left(\frac{\sqrt3}{2}U\right)^2}\\\ &=\sqrt{\frac94U^2+\frac34U^2}\\\ &=\sqrt3U. \end{aligned} \\]

所以

\\[ \boxed{|V\_{AB}|=\sqrt3U}. \\]

### **方法二：向量几何**

\\[ V\_{AB}=V\_{AN}-V\_{BN} \\]

根据余弦定理，

\\[ |V\_{AB}|^2=U^2+U^2-2U^2\cos120^\circ. \\]

由于

\\[ \cos120^\circ=-\frac12, \\]

于是

\\[ |V\_{AB}|^2=3U^2. \\]

因此仍然得到

\\[ |V\_{AB}|=\sqrt3U. \\]

### **回到手册的算例**

IEEE 33 节点系统的额定线电压为 12.66 kV。

所以其相电压有效值为

\\[ \boxed{ U=\frac{12.66}{\sqrt3} \approx7.309\ \mathrm{kV}. } \\]

| 数值           | 物理意义                   |
| ------------ | ---------------------- |
| \\(U\\)      | 任意一相相对于中性点的电压有效值       |
| 12.66 kV     | 任意两相之间的线电压有效值          |
| \\(\sqrt3\\) | 由三相电压相量相差 120° 产生的几何比例 |

此外，上面的复数计算还能得到线电压相角。

\\[ V\_{AB}=\sqrt3U\angle30^\circ. \\]

所以三种线电压为

\\[ \boxed{ \begin{aligned} V\_{AB}&=\sqrt3U\angle30^\circ,\\\ V\_{BC}&=\sqrt3U\angle-90^\circ,\\\ V\_{CA}&=\sqrt3U\angle150^\circ. \end{aligned}} \\]

对应的时域表达式为

\\[ \boxed{ \begin{aligned} v\_{AB}(t)&=\sqrt6U\cos(\omega t+30^\circ),\\\ v\_{BC}(t)&=\sqrt6U\cos(\omega t-90^\circ),\\\ v\_{CA}(t)&=\sqrt6U\cos(\omega t+150^\circ). \end{aligned}} \\]

注意这里的 \\(\sqrt6U\\) 是线电压的峰值。

# **六、第 6 页：三相功率、星形等效和线电流**

## **1. 什么是对称星形等效电路？**

假设三相电源对称，三条线路阻抗相同，三相负荷也具有完全相同的阻抗。

### **三相对称星形连接的供电电路**

这里有

\\[ Z\_{\ell,A}=Z\_{\ell,B}=Z\_{\ell,C}=Z\_\ell, \\]

\\[ Z\_{L,A}=Z\_{L,B}=Z\_{L,C}=Z_L. \\]

对于完全对称的系统，中性线电流为零。

\\[ I_A+I_B+I_C=0. \\]

因此三相具有相同的电路结构，并且计算结果只相差固定的 120° 相角，可以选择其中一相独立进行等效计算。

## **2. 每相电流等于对应线电流是什么意思？**

以 A 相为例：

- A 相线电流是沿 A 相输电导线流动的电流。
- A 相负荷电流是流过 A 相负荷阻抗的电流。

在星形连接中，这两个部分串联，没有其他电流分支，因此根据基尔霍夫电流定律，

\\[ \boxed{I\_{\mathrm{line},A}=I\_{\mathrm{phase},A}}. \\]

同理，

\\[ I\_{\mathrm{line},B}=I\_{\mathrm{phase},B}, \\]

\\[ I\_{\mathrm{line},C}=I\_{\mathrm{phase},C}. \\]

对称星形连接的两个重要关系为

\\[ \boxed{ \begin{aligned} U\_{\mathrm{line}}&=\sqrt3U\_{\mathrm{phase}},\\\ I\_{\mathrm{line}}&=I\_{\mathrm{phase}}. \end{aligned}} \\]

这些比例关系依赖于连接形式。例如，三角形连接中的相电压与线电压关系以及相电流与线电流关系有所不同。

## **3. 为什么三相的复功率相等？**

假设三相负荷的阻抗均为

\\[ Z=|Z|\angle\varphi. \\]

三个相电压为

\\[ \begin{aligned} V\_{AN}&=U\angle0^\circ,\\\ V\_{BN}&=U\angle-120^\circ,\\\ V\_{CN}&=U\angle120^\circ. \end{aligned} \\]

根据交流欧姆定律 \\(I=V/Z\\)，

\\[ \begin{aligned} I_A&=I\angle(-\varphi),\\\ I_B&=I\angle(-120^\circ-\varphi),\\\ I_C&=I\angle(120^\circ-\varphi), \end{aligned} \\]

其中

\\[ I=\frac{U}{|Z|}. \\]

### **三相电压与电流相量**

实线表示电压，虚线表示电流。两种量分别采用归一化绘图比例，每一相的电压与电流夹角均相同。

分别计算每相复功率。

**A 相**

\\[ \begin{aligned} S_A&=V\_{AN}I_A^\*\\\ &=UI\angle[0^\circ-(-\varphi)]\\\ &=UI\angle\varphi. \end{aligned} \\]

**B 相**

\\[ \begin{aligned} S_B&=V\_{BN}I_B^\*\\\ &=UI\angle[-120^\circ-(-120^\circ-\varphi)]\\\ &=UI\angle\varphi. \end{aligned} \\]

**C 相**

\\[ \begin{aligned} S_C&=V\_{CN}I_C^\*\\\ &=UI\angle[120^\circ-(120^\circ-\varphi)]\\\ &=UI\angle\varphi. \end{aligned} \\]

所以

\\[ \boxed{S_A=S_B=S_C=UIe^{j\varphi}}. \\]

这就是手册所说的“三相电压和电流一起旋转，相角差相同，所以每相的复功率相等”。

## **4. 一相复功率乘以三是在计算什么？**

计算的是整个三相系统的总复功率。

每相复功率分别为

\\[ S_A=P_A+jQ_A, \\]

\\[ S_B=P_B+jQ_B, \\]

\\[ S_C=P_C+jQ_C. \\]

三相总功率为

\\[ \begin{aligned} S\_{3\phi}&=S_A+S_B+S_C\\\ &=(P_A+P_B+P_C)\\\ &\quad+j(Q_A+Q_B+Q_C). \end{aligned} \\]

因为三相对称，所以

\\[ S_A=S_B=S_C. \\]

因此

\\[ \boxed{S\_{3\phi}=3S_A=3V\_{AN}I_A^\*}. \\]

直接得到

\\[ \boxed{ \begin{aligned} P\_{3\phi}&=3P_A,\\\ Q\_{3\phi}&=3Q_A,\\\ |S\_{3\phi}|&=3|S_A|. \end{aligned}} \\]

再利用

\\[ U\_{\mathrm{phase}} =\frac{U\_{\mathrm{line}}}{\sqrt3}, \\]

\\[ I\_{\mathrm{phase}}=I\_{\mathrm{line}}, \\]

得到

\\[ \begin{aligned} |S\_{3\phi}| &=3U\_{\mathrm{phase}}I\_{\mathrm{phase}}\\\ &=3\frac{U\_{\mathrm{line}}}{\sqrt3}I\_{\mathrm{line}}. \end{aligned} \\]

最终得到电力系统中最常用的三相功率公式。

\\[ \boxed{ |S\_{3\phi}|=\sqrt3U\_{\mathrm{line}}I\_{\mathrm{line}} } \\]

进一步得到有功和无功表达式。

\\[ \boxed{ \begin{aligned} P\_{3\phi}&=\sqrt3U\_{\mathrm{line}}I\_{\mathrm{line}}\cos\varphi,\\\ Q\_{3\phi}&=\sqrt3U\_{\mathrm{line}}I\_{\mathrm{line}}\sin\varphi. \end{aligned}} \\]

# **七、手册中的“两条计算路径”具体是什么？**

本例要求计算三相系统容量 10 MVA、线电压 12.66 kV 所对应的电流。

两条路径分别是从三相整体出发和从单相等效电路出发。

**同一个对称三相系统**

\\[ |S\_{3\phi}|=10\ \mathrm{MVA} \\]

\\[ U\_{\mathrm{line}}=12.66\ \mathrm{kV} \\]

路径一

**直接计算三相**

\\[ I=\frac{S\_{3\phi}}{\sqrt3U\_{\mathrm{line}}} \\]

\\[ =\frac{10000}{\sqrt3\times12.66} \\]

### **456.04 A**

路径二

**先进行单相等效**

\\[ |S_A|=\frac{10000}{3} \\]

\\[ U_A=\frac{12.66}{\sqrt3} \\]

\\[ I=\frac{|S_A|}{U_A} \\]

### **456.04 A**

两条路径使用相同的物理规律，所以得到相同的线电流有效值。

路径一使用三相整体的功率公式。

\\[ I\_{\mathrm{line}} =\frac{10000}{\sqrt3\times12.66} \approx456.04\ \mathrm A. \\]

路径二先把总容量平均分配到三相。

\\[ |S_A|=\frac{10000}{3}=3333.33\ \mathrm{kVA}. \\]

然后计算相电压。

\\[ U\_{\mathrm{phase}}=\frac{12.66}{\sqrt3} \approx7.309\ \mathrm{kV}. \\]

最后使用单相功率公式。

\\[ I\_{\mathrm{phase}} =\frac{3333.33}{12.66/\sqrt3} \approx456.04\ \mathrm A. \\]

为什么两者相等？可以直接进行代数推导。

\\[ \boxed{ \frac{S\_{3\phi}/3}{U\_{\mathrm{line}}/\sqrt3} =\frac{S\_{3\phi}}{\sqrt3U\_{\mathrm{line}}} } \\]

这实际上从数学上验证了采用单相等效电路进行电力系统计算的合理性。

# **八、总结：这五页知识之间的逻辑关系**

\#chatgpt-mermaid-\_r_nt\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_nt\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_nt\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_nt\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_nt\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_nt\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_nt\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_nt\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_nt\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_nt\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_nt\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_nt\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_nt\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_nt\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_nt\_ p{margin:0;}#chatgpt-mermaid-\_r_nt\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_nt\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_nt\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_nt\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_nt\_ .label text,#chatgpt-mermaid-\_r_nt\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_nt\_ .node rect,#chatgpt-mermaid-\_r_nt\_ .node circle,#chatgpt-mermaid-\_r_nt\_ .node ellipse,#chatgpt-mermaid-\_r_nt\_ .node polygon,#chatgpt-mermaid-\_r_nt\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_nt\_ .rough-node .label text,#chatgpt-mermaid-\_r_nt\_ .node .label text,#chatgpt-mermaid-\_r_nt\_ .image-shape .label,#chatgpt-mermaid-\_r_nt\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_nt\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_nt\_ .rough-node .label,#chatgpt-mermaid-\_r_nt\_ .node .label,#chatgpt-mermaid-\_r_nt\_ .image-shape .label,#chatgpt-mermaid-\_r_nt\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_nt\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_nt\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_nt\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_nt\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_nt\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_nt\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_nt\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_nt\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_nt\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_nt\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_nt\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_nt\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_nt\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_nt\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_nt\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_nt\_ .icon-shape,#chatgpt-mermaid-\_r_nt\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_nt\_ .icon-shape p,#chatgpt-mermaid-\_r_nt\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_nt\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_nt\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_nt\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_nt\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_nt\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_nt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_nt\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_nt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_nt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_nt\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_nt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_nt\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_nt\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_nt\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_nt\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_nt\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_nt\_ .node rect,#chatgpt-mermaid-\_r_nt\_ .node circle,#chatgpt-mermaid-\_r_nt\_ .node ellipse,#chatgpt-mermaid-\_r_nt\_ .node polygon,#chatgpt-mermaid-\_r_nt\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_nt\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_nt\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_nt\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_nt\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_nt\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}欧姆定律基尔霍夫电压定律直流功率平衡恒功率负荷与非线性方程正弦交流与有效值电压电流相量复功率 S = VI\*有功、无功与视在功率三相系统与单相等效交流潮流建模

建议牢牢记住以下七组基本关系。

| 物理规律或数学工具 | 核心公式                                                           |
| --------- | -------------------------------------------------------------- |
| 直流欧姆定律    | \\(U=RI\\)                                                     |
| 电压关系      | \\(U_s=RI+U_L\\)                                               |
| 功率平衡      | \\(P_s=P_L+P\_{\rm loss}\\)                                    |
| 正弦波有效值    | \\(U\_{\rm rms}=U_m/\sqrt2\\)                                  |
| 交流欧姆定律    | \\(V=ZI\\)                                                     |
| 复功率       | \\(S=VI^\*=P+jQ\\)                                             |
| 对称三相视在功率  | \\(\lvert S\_{3\phi}\rvert=\sqrt3U\_{\rm line}I\_{\rm line}\\) |

**后续学习潮流计算时，最重要的是将交流欧姆定律、节点电流守恒与复功率定义结合起来。**

由交流欧姆定律和节点电流守恒，可以建立节点导纳矩阵方程

\\[ I=Y\_{\mathrm{bus}}V. \\]

再结合复功率定义，

\\[ S_i=V_iI_i^\*, \\]

最终就能够推导出标准交流潮流方程

\\[ \boxed{ P_i+jQ_i = V_i\left(\sum\_{j=1}^{N}Y\_{ij}V_j\right)^\* }. \\]

至此，从最简单的直流电路过渡到 IEEE 33 节点系统所需要的主要物理基础就建立起来了。