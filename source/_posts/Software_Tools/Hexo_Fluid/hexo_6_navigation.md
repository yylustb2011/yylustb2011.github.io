---
title: Hexo · 06 两行主类与单列子菜单
date: 2026-12-19 10:45:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, 导航]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_6_Navigation/
math: true
---

以数学基础下的线性代数为例。文件夹负责整理源文件，文章头部负责分类，Fluid 菜单负责把读者带到相应的分类页。

<!-- more -->

## 1. 分类名和路径

在 `source/_posts/Mathematical_Foundations/Linear_Algebra/` 新建 Markdown，头部填写 `categories: [数学基础, 线性代数]`。在 `_config.yml` 建立映射。

```yaml
category_map:
  数学基础: Mathematical_Foundations
  线性代数: Linear_Algebra
```

Hexo 默认会把下划线转换为短横线。本站的 `scripts/categories.js` 对已映射的英文名称保留下划线，并按父子关系拼接路径。新建分类时把两级名称都写进映射。

## 2. 首页菜单

在上一节的四项之后追加主类。下面只摘录一项，合并时保留原有入口。

```yaml
navbar:
  menu:
    - name: "数学<br>基础"
      submenu:
        - name: 线性代数
          link: /categories/Mathematical_Foundations/Linear_Algebra/
```

`<br>` 在第二个字后换行。每个 submenu 项对应一行，link 指向分类页。`source/css/notes.css` 设置桌面下拉菜单不换行、手机子类占满一行。将它列入 `custom_css` 后才会加载。

`scripts/local-assets.js` 将 npm 安装的 jQuery 和 Bootstrap 发布到 vendor/，主题的 static_prefix 指向该目录。新站采用这套配置时先执行 `npm install jquery@3 bootstrap@4`，否则找不到菜单依赖。

## 3. 四个入口加回后，怎样调整菜单位置

桌面端使用 `.dropdown-toggle` 控制主类的行高和间距，`.dropdown-item` 设为块级并禁止文字折行。原来的第七项是常用工具，前面插入四项后它成为第十一项。把靠右对齐规则同步更新，避免最后一列菜单伸出窗口。

```css
#navbar .dropdown:nth-child(11) .dropdown-menu {left:auto;right:0}
#mobile-grid-menu .mobile-grid-cell {flex:0 0 100%;max-width:100%}
#mobile-grid-menu .row > .mobile-grid-cell:nth-child(-n+4) {flex:0 0 25%;max-width:25%}
```

第二条让手机端每个子类占一行。第三条只匹配最前面的四个直接入口，优先级更高。若再次调整导航结构，要同步检查序号和窄屏显示。

## 检查菜单数量

$$
N=3+6+6+4+2+5+5=31\tag{1}\label{eq:hexo-6-navigation}
$$

由式 $\eqref{eq:hexo-6-navigation}$ 可知，七个菜单共应列出 31 个子类。桌面和手机各渲染一套菜单，核对时只统计其中一套。

---

上一节 [05 恢复首页、归档、分类和标签](/posts/Software_Tools/Hexo_Fluid/Hexo_5_Pages/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [07 数学公式、对齐与引用](/posts/Software_Tools/Hexo_Fluid/Hexo_7_Math/)
