---
title: Hexo · 04 分类网址中的下划线为什么变成短横线
date: 2026-12-19 10:47:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, 分类]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_4_Slug/
math: true
---

点开“数学基础 → 线性代数”出现 404。打开 public 目录发现分类确实生成了，但目录名是 `Mathematical-Foundations/Linear-Algebra`，菜单写的是 `Mathematical_Foundations/Linear_Algebra`。

<!-- more -->

## 1. 从实际输出定位问题

在 Website 内执行以下命令。

```powershell
Get-ChildItem public/categories -Directory
Get-ChildItem public/categories -Filter index.html -Recurse
```

第一行只看一级目录，第二行列出各级分类页面。目录已经存在时，先逐段对比大小写、下划线和短横线。文章能正常打开，只能证明文章的 permalink 生效。

## 2. 为什么设置了 category_map 还会变

文章头部写 `categories: [数学基础, 线性代数]`。在 `_config.yml` 中设置两级映射。

```yaml
filename_case: 0
category_map:
  数学基础: Mathematical_Foundations
  线性代数: Linear_Algebra
```

查看本站 Hexo 7 的 `node_modules/hexo/dist/models/category.js`。分类模型先读取 category_map，再调用 slugize 把名称转成网址片段。后一步仍会把下划线转成短横线。`filename_case: 0` 保留大小写，对这个替换无效。

## 3. 在站点脚本里保留下划线

新建 `scripts/categories.js`，完整内容如下。脚本放在站点根目录内，重装依赖时会保留。

```js
// Hexo's default slugizer converts underscores to hyphens.
const Category = hexo.model('Category')
const fallback = Category.schema.paths.slug.getter
Category.schema.virtual('slug').get(function () {
  const part = hexo.config.category_map[this.name]
  if (!part || !/^[a-zA-Z0-9_]+$/.test(part)) return fallback.call(this)
  const parent = this.parent && Category.findById(this.parent)
  return parent ? parent.slug + '/' + part : part
})
```

1. `hexo.model('Category')` 取得分类模型。先保存原有 getter，以便没有映射的分类沿用默认规则。
2. 读取当前分类的映射值。正则只接受英文字母、数字和下划线，避免把斜杠等字符直接拼进单个路径片段。
3. 有父类时先取得父类的 slug，再拼接当前片段。只改最后一段会让父类继续使用短横线。

脚本只影响分类网址。标签、文章 permalink 和磁盘上的源文件名各有独立规则。升级 Hexo 后要再次检查模型接口和生成结果。

## 4. 清理旧目录，再检查链接

```powershell
hexo clean
hexo g
Test-Path public/categories/Mathematical_Foundations/Linear_Algebra/index.html
Test-Path public/categories/Mathematical-Foundations/Linear-Algebra/index.html
```

先停掉旧预览进程。第一行清除缓存与旧页面，第二行重新生成。两次路径测试应依次返回 True、False。再用 `hexo s` 打开[线性代数分类页](/categories/Mathematical_Foundations/Linear_Algebra/)。

设 $M$ 为菜单里的子类地址集合，$G$ 为生成的分类地址集合。检查时去掉文件名 index.html，保留末尾斜杠。

$$
\lvert M\setminus G\rvert=0\tag{1}\label{eq:routes}
$$

式 $\eqref{eq:routes}$ 检查每条菜单地址都有对应页面。只核对两边的条数会漏掉拼写不一致的情况。

---

上一节 [03 固定文章网址](/posts/Software_Tools/Hexo_Fluid/Hexo_3_Permalink/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [05 恢复首页、归档、分类和标签](/posts/Software_Tools/Hexo_Fluid/Hexo_5_Pages/)
