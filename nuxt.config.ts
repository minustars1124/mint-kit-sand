// https://nuxt.com/docs/api/configuration/nuxt-config
import DiscList from './assets/json/discs.json';
const discList : Array<Disc> = DiscList.items;
interface Disc {
  id: string,
}

export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: 'ja'
      },
      link: [{
        rel: 'icon',
        href: '/favicon.ico'
      }]
    }
  },
  css: [
    '~/assets/css/reset.css',
    '~/assets/css/style.css'
  ],
  devtools: { enabled: true },
  experimental: {
    defaults: {
      nuxtLink: {
        // サーバー側で末尾に / を付けた URL へ転送されるため、リンクも合わせる
        trailingSlash: 'append'
      }
    }
  },
  nitro: {
    prerender: {
      // 動的ルーティングを行っている disc/[id] と sitemap.xml の静的ファイル生成を実施
      routes: [...discList.map(disc => '/disc/' + disc.id), '/sitemap.xml']
    }
  }
})
