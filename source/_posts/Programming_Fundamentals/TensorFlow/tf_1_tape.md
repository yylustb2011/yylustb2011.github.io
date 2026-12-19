---
title: TensorFlow · 用 GradientTape 求导
date: 2026-12-19 10:27:00
categories: [编程基础, TensorFlow]
permalink: posts/Programming_Fundamentals/TensorFlow/Tf_1_Tape/
math: true
---

对同一个损失 $L=(w-3)^2$ 求导，比较 TensorFlow 与 [PyTorch](/posts/Programming_Fundamentals/PyTorch/Torch_1_Gradient/) 读取梯度的方式。

<!-- more -->

```python
import tensorflow as tf
w = tf.Variable(1.0)
with tf.GradientTape() as tape:
    loss = (w - 3)**2
grad = tape.gradient(loss, w)
print(grad.numpy())
```

在已安装 TensorFlow 2 的 Python 环境运行。记录器自动跟踪可训练变量，`gradient` 的第一个参数是目标，第二个参数是求导变量。

## 计算结果

$$
\left.\frac{dL}{dw}\right\rvert_{w=1}=-4\tag{1}\label{eq:tf-1-tape}
$$

由式 $\eqref{eq:tf-1-tape}$ 可知，输出应为 −4。若损失在记录范围外计算，记录中可能没有从变量到损失的运算路径，此时梯度会返回 None。
