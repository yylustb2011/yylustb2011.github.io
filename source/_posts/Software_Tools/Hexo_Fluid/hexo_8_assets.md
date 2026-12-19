---
title: Hexo · 08 本地菜单依赖、文章配图与友链图片 404
date: 2026-12-19 10:43:00
index_img: /img/index/hexo.png
categories: [常用工具, Hexo]
tags: [Hexo, Fluid, 图片]
permalink: posts/Software_Tools/Hexo_Fluid/Hexo_8_Assets/
math: true
---

建站时要分别检查三类资源。菜单要加载脚本和样式，文章要能找到配图，主题自带页面也可能引用不存在的文件。本次检查发现默认友链页引用了缺失的 `/img/favicon.png`。

<!-- more -->

## 1. 让菜单从本地加载依赖

本站用 `npm install jquery@3 bootstrap@4` 把 jQuery 和 Bootstrap 装到项目内。node_modules 不会自动发布到 public，仍需把浏览器要访问的三个文件输出到 vendor 目录。

在 `_config.fluid.yml` 中指定两个资源前缀。

```yaml
static_prefix:
  jquery: /vendor/
  bootstrap: /vendor/
```

`scripts/local-assets.js` 中的 navbar-assets 生成器负责以下映射。若只修改前缀而没有生成这些文件，浏览器访问它们会得到 404。

| 发布地址 | 作用 |
| --- | --- |
| `/vendor/jquery.min.js` | 提供 Bootstrap 4 使用的 jQuery |
| `/vendor/css/bootstrap.min.css` | 导航和布局样式 |
| `/vendor/js/bootstrap.min.js` | 含 Popper 的 bundle，处理下拉等交互 |

## 2. 复制文章后，让相对图片路径仍然可用

[VS Code 教程](/posts/Software_Tools/VS_Code/VS_Code_MathJax/)的截图和 Markdown 放在同一个源目录。文章网址由 permalink 指定，生成目录与源目录不同。要让相对路径在编辑器和网页里都可用，保留图片文件名，并在文章头部登记。

```yaml
local_images: [VSCode渲染数学问题.png]
```

正文写 `![预览截图](./VSCode渲染数学问题.png)`。`local_images` 是下面脚本读取的自定义字段。post-local-images 从文章源目录读取文件，再发布到生成页面旁边。只接受同目录的图片文件名。首页缩略图采用另一种方式，放在 `source/img/index/vscode.png`，通过 `index_img: /img/index/vscode.png` 引用。

## 3. 两个生成器的完整代码

在根目录创建 `scripts/local-assets.js`。这里放的是本站实际运行的代码。

```js
const fs = require('fs');
const path = require('path');

// Publish explicitly listed sibling images beside the generated article.
hexo.extend.generator.register('post-local-images', ({ posts }) => {
  const routes = [];
  posts.each(post => {
    for (const file of post.local_images || []) {
      if (!/^[^/\\:]+\.(png|jpe?g|webp|gif)$/i.test(file)) continue;
      const source = path.join(hexo.source_dir, path.dirname(post.source), file);
      routes.push({
        path: path.posix.join(post.path.endsWith('/') ? post.path : path.posix.dirname(post.path), file),
        data: () => fs.createReadStream(source)
      });
    }
  });
  return routes;
});
hexo.extend.generator.register('navbar-assets', () => [
  ['jquery.min.js', 'jquery/dist/jquery.min.js'],
  ['css/bootstrap.min.css', 'bootstrap/dist/css/bootstrap.min.css'],
  ['js/bootstrap.min.js', 'bootstrap/dist/js/bootstrap.bundle.min.js']
].map(([file, source]) => ({
  path: 'vendor/' + file,
  data: () => fs.createReadStream(require.resolve(source))
})));
```

`path.join` 拼接本机文件路径。`path.posix.join` 保证页面地址使用正斜杠。`require.resolve` 找到包内的实际文件，`createReadStream` 读取内容交给 Hexo 输出。

## 4. 排查默认友链页的图片 404

本次构建成功后检查所有页面，发现 `public/links/index.html` 引用了 `/img/favicon.png`，而 public/img 下只有主题提供的 fluid.png 等文件。查看 `node_modules/hexo-theme-fluid/_config.yml`，定位到 links.items 中的默认头像。浏览器标签页的小图标本身使用 fluid.png。

本站没有使用友链页，因此在 `_config.fluid.yml` 中关闭它。

```yaml
links:
  enable: false
```

需要友链时，可改回 true，在自己的 links.items 中为每一项指定可访问的 avatar，例如 `/img/fluid.png`。直接修改 node_modules 中的默认配置会在重装后丢失。

## 5. 链接检查脚本本身报错怎么办

本次从命令行传入检查代码时，正则中的转义字符在多层字符串中丢失，Node.js 提示 `Invalid regular expression flags`。这时脚本还没有发出网页请求。保留原始字符串，或直接把检查代码保存成 js 文件，可以避免反复转义。下面用字符串匹配检查首页，不需要正则。

```powershell
node -e "const fs=require('fs'); const html=fs.readFileSync('public/index.html','utf8'); console.log(html.includes('/categories/Software_Tools/Hexo_Fluid/'))"
```

`-e` 直接运行后面的 JavaScript。`readFileSync` 读取构建结果，`includes` 检查首页里有没有指定地址。输出 True 只说明链接存在，目标能否打开还要通过本地服务确认。

## 6. 验证修复

```powershell
hexo clean
hexo g
Test-Path public/links/index.html
Test-Path public/vendor/js/bootstrap.min.js
Test-Path public/posts/Software_Tools/VS_Code/VS_Code_MathJax/VSCode渲染数学问题.png
```

先清理再生成，防止停用页面后仍读到上一次的文件。按本站配置，三项应依次为 False、True、True。启动 `hexo s` 后打开开发者工具的网络面板，刷新并滚动到截图处，检查是否出现 404。

$$
N_{\rm missing}=N_{\rm checked}-N_{\rm found}\tag{1}\label{eq:assets}
$$

式 $\eqref{eq:assets}$ 中每个地址只统计一次。本次修复前有一个缺失地址，修复后应为零。这里检查站内资源，外部图标字体等仍需联网加载。

---

上一节 [07 数学公式、对齐与引用](/posts/Software_Tools/Hexo_Fluid/Hexo_7_Math/) · [系列目录](/categories/Software_Tools/Hexo_Fluid/) · 下一节 [09 源码放 main，网页放 gh-pages](/posts/Software_Tools/Hexo_Fluid/Hexo_9_Github/)
