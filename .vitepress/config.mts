import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "Rodney Ndum",
    description: "Finance Professor & Researcher",
    head: [
        ['link', { rel: 'icon', href: '/assets/images/favicon.ico' }]
    ],
    themeConfig: {
        // We are using a custom layout, so we might not need nav/sidebar
        // But keeping it minimal
        socialLinks: [
            { icon: 'github', link: 'https://github.com/rndum' }
        ]
    },
    // Force clean URLs
    cleanUrls: true,
    vite: {
        plugins: [{
            // Dev only: serve public/<dir>/index.html for /<dir> and /<dir>/,
            // matching how GitHub Pages serves folders (e.g. /teaching/corpfin/).
            name: 'public-dir-index',
            configureServer(server) {
                server.middlewares.use(async (req, _res, next) => {
                    const { existsSync } = await import('fs')
                    const { resolve } = await import('path')
                    const [path, query = ''] = (req.url || '').split('?')
                    const dir = path.replace(/\/$/, '')
                    if (dir && !/\.[a-z0-9]+$/i.test(dir) &&
                        existsSync(resolve(server.config.publicDir, '.' + dir, 'index.html'))) {
                        req.url = dir + '/index.html' + (query ? '?' + query : '')
                    }
                    next()
                })
            }
        }]
    },
    srcExclude: ['_legacy_backup/**'],
    buildEnd: async (siteConfig) => {
        // Create .nojekyll file for GitHub Pages
        const { writeFileSync } = await import('fs')
        const { resolve } = await import('path')
        const nojekyllPath = resolve(siteConfig.outDir, '.nojekyll')
        writeFileSync(nojekyllPath, '')
    }
})
