---
title: PyTorch · 标量自动求导
date: 2026-12-19 10:26:00
categories: [编程基础, PyTorch]
permalink: posts/Programming_Fundamentals/PyTorch/Torch_1_Gradient/
math: true
---

给定损失函数 $L=(w-3)^2$，检查 PyTorch 在 $w=1$ 处算出的梯度。

<!-- more -->

```python
import torch
w = torch.tensor(1.0, requires_grad=True)
loss = (w - 3)**2
loss.backward()
print(w.grad.item())
```

在已安装 torch 的 Python 环境运行。`requires_grad=True` 开启求导，`backward()` 从损失向后计算梯度，`item()` 取出标量值。

## 计算结果

$$
\frac{dL}{dw}=2(w-3)\tag{1}\label{eq:torch-1-gradient}
$$

由式 $\eqref{eq:torch-1-gradient}$ 可知，梯度为 −4，沿负梯度更新会增大参数。多次反向传播会累加梯度，下一轮计算前可用 `w.grad = None` 清空旧值。
