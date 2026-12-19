---
title: Node.js · Node.js、JavaScript 和 npm
date: 2026-12-19 10:37:00
index_img: /img/index/nodejs.png
categories: [常用工具, Node.js]
permalink: posts/Software_Tools/Node_JS/Nodejs_1_Intro/
math: true
---

JavaScript 是语言。浏览器可以运行 JavaScript，Node.js 也可以在终端运行它。Hexo 利用 Node.js 读取 Markdown、执行主题模板、生成静态文件。

<!-- more -->

## 1. 运行一个 js 文件

保存为 `demo.js`。

```js
const xs = [1, 2, 3];
console.log(xs.reduce((s, x) => s + x*x, 0));
```

在文件所在目录执行 `node demo.js`。`node` 启动运行环境，后面的文件名告诉它执行哪段代码。`console.log` 把结果写到终端。[数组累加示例](/posts/Programming_Fundamentals/JavaScript/Js_1_Sum/)解释了 reduce。

| 操作 | JavaScript | Python | MATLAB |
| --- | --- | --- | --- |
| 脚本 | demo.js | demo.py | demo.m |
| 运行 | node demo.js | python demo.py | 在命令窗口输入 demo |
| 输出 | console.log(x) | print(x) | disp(x) |
| 查当前目录 | process.cwd() | os.getcwd()，需导入 os | pwd |

Node.js 可以读写文件、启动 HTTP 服务、批量处理数据、运行构建工具。网页里的 document 由浏览器提供，直接在 Node.js 中访问通常会报错。

## 2. npm 和 pip、conda 的关系

npm 随常用的 Node.js 安装包提供，主要负责下载依赖和执行项目脚本。安装包的功能类似 pip。conda 还可以创建环境并管理 Python 解释器及非 Python 依赖。npm 项目通常通过各自的 node_modules 隔离依赖，Node.js 版本另行管理。

```bash
node -v
npm -v
npm install -g hexo-cli
npm install hexo-theme-fluid
npm run build
```

- 前两行检查版本。`-g` 表示全局安装，适用于希望在多个目录直接使用的 hexo 命令。
- 省略 `-g` 时在当前项目安装。Fluid 属于站点依赖，安装后记录在 package.json，具体版本记录在 package-lock.json。
- `npm run build` 执行本站 package.json 里名为 build 的脚本，即 `hexo generate`。克隆项目后用 `npm ci` 按锁文件恢复本地依赖。

## 核对脚本输出

$$
S=\sum_{i=1}^{3}i^2=1+4+9=14\tag{1}\label{eq:nodejs-1-intro}
$$

由式 $\eqref{eq:nodejs-1-intro}$ 可知，终端应打印 14。修改数组后需要保存文件并重新运行，已经结束的 Node.js 进程不会自动重新计算。
