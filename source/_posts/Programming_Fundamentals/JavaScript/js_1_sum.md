---
title: JavaScript · 用 reduce 累加数组
date: 2026-12-19 10:24:00
categories: [编程基础, JavaScript]
permalink: posts/Programming_Fundamentals/JavaScript/Js_1_Sum/
math: true
---

对数组中的每个元素平方，再求和。用一个累加器即可完成，无须单独保存平方数组。

<!-- more -->

```js
const xs = [1, 2, 3];
const sum = xs.reduce((acc, x) => acc + x * x, 0);
console.log(sum);
```

保存为 `sum.js`，运行 `node sum.js`。`acc` 保存上一步的和，`x` 是本次读到的数，三次更新后依次为 1、5、14。

## 计算结果

$$
S=\sum_{i=1}^{3}x_i^2=1+4+9=14\tag{1}\label{eq:js-1-sum}
$$

由式 $\eqref{eq:js-1-sum}$ 可知，最终结果为 14。末尾的 0 是累加初值，因此空数组也能得到 0。
