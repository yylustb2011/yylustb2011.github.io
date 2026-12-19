---
title: 在 VS Code 中用 MathJax 预览 Markdown 公式与交叉引用
date: 2026-12-18 17:35:00
permalink: posts/Software_Tools/VS_Code/VS_Code_MathJax/
index_img: /img/index/vscode.png
local_images: [VSCode渲染数学问题.png]
description: 对照报错截图，在 VS Code 中切换到 MathJax 预览，用向量内积检查多行对齐、编号和交叉引用。
categories: [常用工具, VS Code]
tags: [VS Code, Markdown, MathJax, LaTeX, Hexo]
keywords: [VS Code, Markdown Preview Enhanced, MathJax, Equation References]
math: true
---

在 VS Code 中预览 Markdown 时，如果普通公式能显示，遇到 `\label` 和 `\eqref` 却报错，可以安装 **Markdown Preview Enhanced**，将公式引擎设为 **MathJax**，再用扩展自己的命令打开预览。本文用一个向量内积的例子验证公式编号和正文引用是否同步。

<!-- more -->

## 1. 确认报错原因

![VS Code 左侧为向量内积公式，右侧 KaTeX 预览用红字标出两个无法识别的命令](./VSCode渲染数学问题.png)

截图左侧的公式用 `\label{eq:cpp}` 设置标签，正文用 `\eqref{eq:cpp}` 引用它。右侧的两处红字分别对应这两个命令。

```text
KaTeX parse error: Undefined control sequence: \label
KaTeX parse error: Undefined control sequence: \eqref
```

VS Code 的内置 Markdown 预览使用 KaTeX。它可以显示多行对齐公式和手动编号，但无法直接处理这两个交叉引用命令。

| 命令 | 用途 | KaTeX | MathJax |
| --- | --- | --- | --- |
| `\begin{aligned} … \end{aligned}` | 让多行公式按等号对齐 | 支持 | 支持 |
| `\tag{1}` | 手动指定公式编号为（1） | 支持 | 支持 |
| `\label{eq:cpp}` | 给公式设置唯一标签 | 不支持 | 支持 |
| `\eqref{eq:cpp}` | 在正文中引用带括号的编号 | 不支持 | 支持 |

## 2. 安装 Markdown Preview Enhanced

1. 在 Windows 上按 `Ctrl + Shift + X`，打开扩展面板。
2. 搜索 `@id:shd101wyy.markdown-preview-enhanced`，确认扩展名称为 [Markdown Preview Enhanced](https://marketplace.visualstudio.com/items?itemName=shd101wyy.markdown-preview-enhanced)。
3. 点击“安装”。如果已安装，确认它在当前工作区中处于启用状态。

## 3. 将扩展的公式引擎设为 MathJax

下面两种设置方法任选一种即可。

### 方法一　使用设置界面

1. 按 `Ctrl + ,` 打开设置。
2. 在搜索框中输入 `markdown-preview-enhanced.mathRenderingOption`。
3. 将 **Math Rendering Option** 设为 **MathJax**。

选择“用户”可让设置对所有项目生效。如果只想用于当前博客，选择“工作区”。

### 方法二　编辑 settings.json

按 `Ctrl + Shift + P` 打开命令面板，执行 `Preferences: Open User Settings (JSON)`。如果只配置当前项目，执行 `Preferences: Open Workspace Settings (JSON)`。

使用 `$...$` 和 `$$...$$` 书写公式时，先配置这一项即可。

```json
{
  "markdown-preview-enhanced.mathRenderingOption": "MathJax"
}
```

如果文件已有其他设置，只把上面的键值对添加到原有大括号内，用逗号与其他字段分隔。保留原来的配置。

如果还需要兼容 `\(...\)` 和 `\[...\]`，可以改用下面的完整配置。JSON 字符串中的反斜杠需要写成 `\\`，Markdown 正文中的 LaTeX 命令仍然使用单个反斜杠。

```json
{
  "markdown-preview-enhanced.mathRenderingOption": "MathJax",
  "markdown-preview-enhanced.mathInlineDelimiters": [
    ["$", "$"],
    ["\\(", "\\)"]
  ],
  "markdown-preview-enhanced.mathBlockDelimiters": [
    ["$$", "$$"],
    ["\\[", "\\]"]
  ]
}
```

## 4. 打开扩展提供的侧边预览

**这一步决定了刚才的设置是否生效。** 修改扩展设置后，VS Code 自带的预览仍使用 KaTeX。

1. 保存设置，关闭原来的预览标签页，回到 `.md` 源文件。
2. 按 `Ctrl + Shift + P`，输入 `Markdown Preview Enhanced`。
3. 选择名称中含有 `Open Preview to the Side` 的扩展命令。

| 命令 | 打开的预览 |
| --- | --- |
| `Markdown Preview Enhanced: Open Preview to the Side` | 扩展预览，使用上一步配置的 MathJax |
| `Markdown: Open Preview to the Side` | VS Code 内置预览，使用 KaTeX |

如果设置没有刷新，在命令面板执行 `Developer: Reload Window`，然后重新打开扩展预览。

## 5. 验证公式编号与正文引用

将下面的内容复制到一个空白的 Markdown 文件中。也可以直接预览本文，查看代码块下方的实际效果。

```markdown
已知向量 $a=(0.5,1.5)^\top$ 和 $b=(3,2)^\top$，它们的内积为

$$
\begin{aligned}
a^\top b
&= \sum_{i=1}^{2} a_i b_i \\
&= 0.5 \times 3 + 1.5 \times 2 \\
&= 4.5
\end{aligned}
\tag{1}\label{eq:cpp}
$$

由式 $\eqref{eq:cpp}$ 可知，两个向量的内积为 $4.5$。
```

### 实际渲染效果

已知向量 $a=(0.5,1.5)^\top$ 和 $b=(3,2)^\top$，它们的内积为

$$
\begin{aligned}
a^\top b
&= \sum_{i=1}^{2} a_i b_i \\
&= 0.5 \times 3 + 1.5 \times 2 \\
&= 4.5
\end{aligned}
\tag{1}\label{eq:cpp}
$$

由式 $\eqref{eq:cpp}$ 可知，两个向量的内积为 $4.5$。

### 如何判断配置成功

- 三行公式的等号对齐，公式右侧显示编号 `(1)`。
- 正文显示“由式 (1) 可知”，没有报错或问号。
- 在测试文件中，仅将 `\tag{1}` 改成 `\tag{2}`，保留标签和正文。刷新预览后，公式右侧和正文中的编号应同时变为 `(2)`。

这里使用的是**手动编号、按标签引用**。插入新公式时，需要自行调整 `\tag` 中的数字。若希望按公式出现的顺序自动编号，可参考 [MathJax 自动编号说明](https://docs.mathjax.org/en/latest/input/tex/eqnumbers.html)。启用自动编号并非本例的必要条件。

## 6. 在本站检查同一篇文章

VS Code 扩展只控制编辑器里的预览。本站由 `scripts/math.js` 在生成网页时调用 MathJax，文章头部保留 `math: true` 即可。`_config.fluid.yml` 中的 `post.math.enable` 保持 `false`，避免重复渲染。

在项目根目录执行 `hexo s` 启动预览服务。如果服务已经在运行，直接刷新文章页。对照第 5 节，检查公式右侧的编号，再点击正文中的编号，确认能跳回公式。

网站端的安装和配置见 [Hexo 系列第 7 篇 · 数学公式、对齐与引用](/posts/Software_Tools/Hexo_Fluid/Hexo_7_Math/)。

## 7. 常见问题排查

| 现象 | 优先检查 |
| --- | --- |
| 仍然出现 `KaTeX parse error` | 关闭旧预览，用第 4 节的扩展命令重新打开。检查工作区设置是否覆盖了用户设置。 |
| 找不到扩展预览命令 | 确认扩展已启用，当前文件的语言模式为 Markdown，然后重新加载窗口。 |
| 公式能显示，正文引用却是 `(???)` | 确认 `\label` 和 `\eqref` 的标签完全相同，且同一篇文章内没有重复标签。保存后关闭并重新打开预览。 |
| 公式显示成原始代码 | 检查公式是否仍放在代码围栏中。用于实际渲染的公式应写在代码块外。 |
| 本地预览正常，网站公式错位或换行丢失 | 检查文章头部的 `math: true` 和项目中的 `scripts/math.js`，确认示例中的双反斜杠仍然保留。 |

## 参考资料

- [VS Code 官方文档 · Markdown 数学公式预览](https://code.visualstudio.com/docs/languages/markdown#_math-formula-rendering)
- [KaTeX 官方文档 · 命令支持表](https://katex.org/docs/support_table.html)
- [Markdown Preview Enhanced · 扩展主页](https://marketplace.visualstudio.com/items?itemName=shd101wyy.markdown-preview-enhanced)
- [MathJax 官方文档 · 公式编号与引用](https://docs.mathjax.org/en/latest/input/tex/eqnumbers.html)
- [Hexo Fluid 用户手册 · 配置指南](https://hexo.fluid-dev.com/docs/guide/)
