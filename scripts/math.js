const { mathjax } = require('mathjax-full/js/mathjax.js');
const { TeX } = require('mathjax-full/js/input/tex.js');
const { SVG } = require('mathjax-full/js/output/svg.js');
const { liteAdaptor } = require('mathjax-full/js/adaptors/liteAdaptor.js');
const { RegisterHTMLHandler } = require('mathjax-full/js/handlers/html.js');
require('mathjax-full/js/input/tex/ams/AmsConfiguration.js');
const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);

// Keep TeX out of Markdown's escaping, emphasis and line break rules.
hexo.extend.filter.register('marked:extensions', extensions => {
  extensions.push({
    name: 'texMath', level: 'inline',
    start(src) { return src.indexOf('$'); },
    tokenizer(src) {
      const match = /^(\$\$[\s\S]+?\$\$|\$(?![\s$])(?:\\.|[^$\n\\])+?\$)/.exec(src);
      if (match) return { type: 'texMath', raw: match[0] };
    },
    renderer({raw}) {
      return raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
  });
});

function createDocument(html) {
  return mathjax.document(html, {
    InputJax: new TeX({
      packages: ['base', 'ams'], tags: 'ams',
      inlineMath: [['$', '$'], ['\\(', '\\)']]
    }),
    OutputJax: new SVG({fontCache: 'none'})
  });
}

// Separate documents keep labels and automatic numbering local to each post.
hexo.extend.filter.register('after_post_render', data => {
  if (!data.math) return;
  const doc = createDocument(data.content);
  doc.render();
  data.content = adaptor.innerHTML(adaptor.body(doc.document));
}, 5);

hexo.extend.generator.register('math-style', () => {
  const doc = createDocument('');
  return {path: 'css/math.css', data: adaptor.textContent(doc.outputJax.styleSheet(doc))};
});
