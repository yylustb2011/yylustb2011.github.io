// Keep bookmarks working after article changes.
const routes = {
  "posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_vector/": "posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_ACvector/",
  "posts/Power_Systems/Circuit_Theory/Circuit_Basics_2_ACPower/": "posts/Power_Systems/Circuit_Theory/Circuit_Basics_3_ACPower/",
  "posts/Power_Systems/Circuit_Theory/Circuit_1_Divider/": "posts/Power_Systems/Circuit_Theory/Circuit_demo/",
  "posts/Power_Systems/Circuit_Theory/Circuit_1_Basics/": "posts/Power_Systems/Circuit_Theory/Circuit_demo/",
  "posts/Software_Tools/Hexo_Fluid/Hexo_4_Permalink/": "posts/Software_Tools/Hexo_Fluid/Hexo_3_Permalink/",
  "posts/Software_Tools/Hexo_Fluid/Hexo_5_Math/": "posts/Software_Tools/Hexo_Fluid/Hexo_7_Math/",
  "posts/Software_Tools/Hexo_Fluid/Hexo_2_Github/": "posts/Software_Tools/Hexo_Fluid/Hexo_9_Github/",
  "posts/Software_Tools/Hexo_Fluid/Hexo_3_Multi/": "posts/Software_Tools/Hexo_Fluid/Hexo_10_Multi/"
}
hexo.extend.generator.register('tutorial-redirects', function () {
  return Object.entries(routes).map(([from, to]) => {
    const href = this.config.root + to
    return {
      path: from + 'index.html',
      data: `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>教程已更新</title><link rel="canonical" href="${href}"><meta http-equiv="refresh" content="0;url=${href}"><a href="${href}">打开新地址</a></html>`
    }
  })
})
