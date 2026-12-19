---
title: C++ · 整数除法与均值
date: 2026-12-19 10:23:00
categories: [编程基础, C++]
permalink: posts/Programming_Fundamentals/cpp/Cpp_1_Mean/
math: true
---

用 C++ 求两个整数的平均值。先把其中一个数转成浮点数，可让加法和除法都按浮点运算。

<!-- more -->

```cpp
#include <iostream>
int main() {
    int a = 2, b = 3;
    double mean = (static_cast<double>(a) + b) / 2;
    std::cout << mean << '\n';
}
```

保存为 `mean.cpp`。装有 g++ 时，在 PowerShell 执行 `g++ mean.cpp -o mean.exe` 编译，`-o` 指定输出文件。执行 `.\mean.exe` 查看结果。

## 计算结果

$$
\bar x=\frac{2+3}{2}=2.5\tag{1}\label{eq:cpp-1-mean}
$$

由式 $\eqref{eq:cpp-1-mean}$ 可知，输出应为 2.5。若直接写 `(a+b)/2`，两个操作数都是整数，除法会舍去小数部分，之后赋给 double 也无法恢复。
