import { defineConfig } from 'astro/config';

// 仓库：https://github.com/carreyda/pages
// 项目站点地址为 https://carreyda.github.io/pages/，所以 base 是仓库名 /pages。
// 如果仓库改名为 carreyda.github.io，请把 base 改成 '/'。
export default defineConfig({
  site: 'https://carreyda.github.io',
  base: '/pages',
  output: 'static',
});
