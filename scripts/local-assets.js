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
