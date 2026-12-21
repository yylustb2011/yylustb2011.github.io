---
title: Word · 01 按 Ctrl+V 报错 53，找不到 MathPage.WLL
date: 2026-12-19 21:15:00
categories: [常用工具, Office]
tags: [Office, Word, MathType, Windows]
permalink: posts/Software_Tools/Office/Word_1_Paste/
index_img: /img/index/word.png
local_images: [docx粘贴问题.png]
math: true
---

在 Windows 版 Word 中按 `Ctrl+V` 粘贴，弹出 Microsoft Visual Basic 的“运行时错误 53”，提示找不到 `MathPage.WLL`。如果急着编辑文档，可以先在当前 Word 会话中临时停用 MathType 命令模板，再测试粘贴。

<!-- more -->

## 1. 报错截图

![Word 粘贴时弹出 Microsoft Visual Basic 运行时错误 53，文件未找到 MathPage.WLL](./docx粘贴问题.png)

先点窗口中的**结束**，退出本次出错的宏。保存正在编辑的文档，保持 Word 打开。

## 2. 为什么文件在，仍然报找不到

MathType 在 Word 中用到了两个文件。

| 文件 | 作用 |
| --- | --- |
| `MathType Commands 2016.dotm` | Word 启动时加载的全局模板，提供 MathType 菜单和宏命令 |
| `MathPage.wll` | MathType 的 Word 加载项，提供相关宏调用的功能 |

本次报错发生在粘贴过程中。宏调用 `MathPage.WLL` 时，Word 未能找到或加载所需组件。根据 [MathType 官方排查说明](https://docs.wiris.com/en_US/interface-and-usability/run-time-error-53-file-not-found-mathpage-wll)，先核对 Word 位数和启动目录。

本机 Word 为 64 位。下面两个目录均有 `MathPage.wll`，文件内容与 `D:\MathType\MathPage\64\MathPage.wll` 一致。

- 用户启动目录为 `%APPDATA%\Microsoft\Word\STARTUP`。
- Office 启动目录为 `C:\Program Files\Microsoft Office\root\Office16\STARTUP`，这里还放有 `MathType Commands 2016.dotm`。

文件存在并不能证明当前 Word 进程已成功加载它。截图也无法确定加载失败的具体原因。因此本次采用方案二，暂时停用调用该组件的命令模板，观察粘贴能否恢复。

## 3. 方案二，运行 Word_Paste_Check.cmd

### 第一步，找到脚本

本站源码中，`Word_Paste_Check.cmd` 与本文放在同一个目录。

```text
source/_posts/Software_Tools/Office/
├── word_1_paste.md
├── docx粘贴问题.png
└── Word_Paste_Check.cmd
```

已有源码时直接使用该文件。也可以[查看脚本全文（纯文本）](/downloads/Word_Paste_Check.cmd.txt)，核对内容后用记事本另存为 `Word_Paste_Check.cmd`，保存类型选“所有文件”，编码选 UTF-8。确认文件名没有多出 `.txt`。

### 第二步，查看加载状态

1. 保持 Word 打开，关闭报错对话框。双击运行 `Word_Paste_Check.cmd`，使用与 Word 相同的 Windows 账户即可。
2. 查看窗口中列出的文件路径及“已加载”状态。`True` 表示已加载，`False` 表示未加载。没有列出某项表示脚本在当前加载项列表中没有找到它。
3. 如果脚本找到已加载的 `MathType Commands 2016.dotm`，会提示是否临时停用。输入 `Y` 并按回车确认。直接按回车则取消操作。
4. 看到“已临时停用模板”后，按任意键关闭命令窗口，回到 Word。**此时先不要重启 Word**，否则启动目录中的模板会重新加载。

停用期间，MathType 模板提供的公式命令暂时不可用。脚本不会删除模板、卸载 MathType 或改写文档。

### 第三步，验证 Ctrl+V

按 `Ctrl+N` 新建空白文档，输入一行普通文字，选中后按 `Ctrl+C`，换行再按 `Ctrl+V`。先验证普通文字，再回到原文档重试原来的粘贴操作。

| 测试结果 | 如何判断 |
| --- | --- |
| 两处都能粘贴，错误框消失 | 本次停用有效，说明报错与模板参与粘贴的过程有关 |
| 普通文字正常，原内容仍报错 | 在空白文档中粘贴原内容，进一步区分剪贴板内容和原文档的影响 |
| 提示未找到已加载的模板 | 脚本未修改设置。到“文件 → 选项 → 加载项”查看实际模板名称和禁用项目 |
| 脚本无法连接 Word | 检查 Word 是否仍打开、是否有对话框等待处理。也可按下节手动操作 |

## 4. 脚本具体改了什么

下面摘出脚本中的关键语句。`$target` 是脚本从加载项列表中找到的、当前已加载的 MathType 命令模板。

```powershell
$word = [Runtime.InteropServices.Marshal]::GetActiveObject('Word.Application')
# 脚本遍历 $word.AddIns，按模板名称和加载状态筛选
# 用户输入 Y 后才执行下一行
$target.Installed = $false
```

第一行连接正在运行的 Word。最后一行将模板的 [Installed 属性](https://learn.microsoft.com/en-us/office/vba/api/word.addin.installed)设为 False，在当前会话中卸载该模板。

也可以在 Word 中手动完成同一操作。打开“文件 → 选项 → 加载项”，在底部“管理”中选择“Word 加载项”，点击“转到”。在“模板”选项卡的“全局模板和加载项”中，取消勾选 `MathType Commands 2016.dotm`，点击“确定”。

## 5. 如何恢复 MathType

需要继续编辑公式时，在上述窗口重新勾选模板。也可以保存文档、退出所有 Word 窗口，再正常启动 Word。

用 $1$ 表示模板已加载，$0$ 表示未加载。对于本机放在 STARTUP 目录中且允许自动加载的模板，正常情况下状态变化为

$$
1 \xrightarrow{\mathrm{Installed=False}} 0
  \xrightarrow{\mathrm{Restart\ Word}} 1
\tag{1}\label{eq:word-template}
$$

由式 $\eqref{eq:word-template}$ 可知，这个办法只对当前会话有效。如果重启后再次报错，先查看“文件 → 选项 → 加载项 → 管理 → 禁用项目”里是否列出 MathPage，再按官方说明修复 MathType 集成。不要通过降低全部宏的安全设置来排查。

参考 [Microsoft 支持 · 加载或卸载模板或加载项程序](https://support.microsoft.com/zh-cn/word/load-or-unload-a-template-or-add-in-program)。
