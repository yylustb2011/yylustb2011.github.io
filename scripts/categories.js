// Hexo's default slugizer converts underscores to hyphens.
const Category = hexo.model('Category')
const fallback = Category.schema.paths.slug.getter
Category.schema.virtual('slug').get(function () {
  const part = hexo.config.category_map[this.name]
  if (!part || !/^[a-zA-Z0-9_]+$/.test(part)) return fallback.call(this)
  const parent = this.parent && Category.findById(this.parent)
  return parent ? parent.slug + '/' + part : part
})
