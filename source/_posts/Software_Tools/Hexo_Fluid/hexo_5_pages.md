---
title: Hexo · 05 恢复首页、归档、分类和标签
date: 2026-12-19 10:46:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, 导航]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_5_Pages/
math: true
---

导航中的“首页、归档、分类、标签”分别打开四个总览页。先确认页面能生成，再在 Fluid 中添加入口。

<!-- more -->

## 1. 四个地址从哪里来

| 菜单 | 地址 | 页面来源 |
| --- | --- | --- |
| [首页](/) | `/` | hexo-generator-index 按日期列出文章 |
| [归档](/archives/) | `/archives/` | hexo-generator-archive 按时间组织文章 |
| [分类](/categories/) | `/categories/` | Fluid 的 categories 布局显示分类树 |
| [标签](/tags/) | `/tags/` | Fluid 的 tags 布局显示标签云 |

先执行 `npm ls --depth=0`，确认已安装 hexo-generator-index、hexo-generator-archive、hexo-generator-category 和 hexo-generator-tag。后两个插件负责生成每个分类和标签的文章列表。分类总览、标签总览还需要对应的页面布局。

## 2. 创建分类页和标签页

若两个页面尚不存在，在 Website 根目录执行以下命令。本站已有这些文件，直接打开检查即可。

```powershell
hexo new page categories
hexo new page tags
```

`page` 表示使用页面模板。两条命令分别建立下面两个 index.md。修改文件顶部的元数据，不要在正文重复写一遍。

`source/categories/index.md`

```yaml
---
title: 文章分类
layout: categories
---
```

`source/tags/index.md`

```yaml
---
title: 文章标签
layout: tags
---
```

`title` 控制标题，`layout` 选择 Fluid 模板。这里用复数。要让页面列出内容，在文章头部填写分类和标签，例如本篇的设置如下。

```yaml
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, 导航]
```

categories 数组按父子关系组织。tags 中的三个标签并列，点击任意标签都能找到本文。

## 3. 在主题中恢复菜单

打开根目录 `_config.fluid.yml`，在原来的 `navbar.menu` 列表开头插入四项。保留后面七个 submenu，与首页同级。

```yaml
navbar:
  blog_title: 远大前程
  menu:
    - name: 首页
      link: /
    - name: 归档
      link: /archives/
    - name: 分类
      link: /categories/
    - name: 标签
      link: /tags/
    # 下方接原有的七个主类
```

`name` 是显示文字，`link` 是相对于站点根目录的路径。不要再写第二个 navbar。站点标题本身也可以返回首页。手机端由 `source/css/notes.css` 把前四个入口各设为 25% 宽，其余子类仍逐行排列。

## 4. 检查导航

修改配置后重新运行 `hexo clean`、`hexo g` 和 `hexo s`，依次清理、生成、预览。逐个点击表中的链接，再从分类和标签各打开一篇文章。

$$
N_{\rm top}=4+7=11\tag{1}\label{eq:top}
$$

式 $\eqref{eq:top}$ 只统计导航中配置的一级入口。站点标题、搜索按钮和明暗模式按钮由主题单独生成。

---

上一节 [04 分类网址中的下划线为什么变成短横线](/posts/Software_Tools/Hexo_Fluid/Hexo_4_Slug/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [06 两行主类与单列子菜单](/posts/Software_Tools/Hexo_Fluid/Hexo_6_Navigation/)
