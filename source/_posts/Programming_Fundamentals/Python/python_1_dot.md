---
title: Python · 用 zip 计算内积
date: 2026-12-19 10:25:00
categories: [编程基础, Python]
permalink: posts/Programming_Fundamentals/Python/Python_1_Dot/
math: true
---

两个实向量按位置相乘，再把各项相加。Python 3.10 起可以让 zip 检查两个序列是否等长。

<!-- more -->

```python
a = [1, 2, 3]
b = [4, 5, 6]
print(sum(x*y for x, y in zip(a, b, strict=True)))
```

保存为 `dot.py`，执行 `python dot.py`。`zip` 逐对取数，生成器逐个给出乘积，`sum` 负责求和。

## 计算结果

$$
a^Tb=1\times4+2\times5+3\times6=32\tag{1}\label{eq:python-1-dot}
$$

由式 $\eqref{eq:python-1-dot}$ 可知，应输出 32。删掉最后一个 6，程序会抛出 ValueError，便于发现维数错误。
