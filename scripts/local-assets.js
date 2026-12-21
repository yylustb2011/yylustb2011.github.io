const fs = require('fs');
const path = require('path');

// Publish explicitly listed sibling images and interactive examples beside the generated article.
hexo.extend.generator.register('post-local-images', ({ posts }) => {
  const routes = [];
  posts.each(post => {
    const files = new Set([...(post.local_images || []), ...(post.local_assets || [])]);
    for (const file of files) {
      if (!/^[^/\\:]+\.(png|jpe?g|webp|gif|html|js|css|txt)$/i.test(file)) continue;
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

// Offer the Office article's companion script as inspectable plain text.
hexo.extend.generator.register('word-paste-source', () => ({
  path: 'downloads/Word_Paste_Check.cmd.txt',
  data: () => fs.createReadStream(path.join(hexo.source_dir, '_posts/Software_Tools/Office/Word_Paste_Check.cmd'))
}))

// The cover lives beside the lesson. Keep its existing homepage URL.
hexo.extend.generator.register('circuit-demo-cover', () => ({
  path: 'img/index/circuit.svg',
  data: () => fs.createReadStream(path.join(hexo.source_dir, '_posts/Power_Systems/Circuit_Theory/circuit_demo/circuit.svg'))
}))

// Share the existing local Mermaid bundle with opt-in Fluid posts.
hexo.extend.generator.register('mermaid-assets', () =>
  ['mermaid.min.js', 'mermaid-LICENSE.txt'].map(file => ({
    path: 'vendor/mermaid/' + file,
    data: () => fs.createReadStream(path.join(hexo.source_dir, '_posts/Power_Systems/Circuit_Theory/circuit_demo', file))
  }))
)
