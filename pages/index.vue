<script setup lang="ts">
import NewsList from '@/assets/json/news.json';
usePageSeo({
  path: '/',
  ogTitle: 'Mint kit sand 公式ウェブサイトトップページ',
});
interface News {
  date: string,
  text: string,
}
const newsList = NewsList.items;
</script>

<template>
  <div class="index">
    <div class="index__picture">
      <picture>
        <img loading="lazy"
           srcset="../assets/images/mks_bgr2.webp"
           alt="Mint kit sandメンバー横並び"
           type="img/webp"/>
      </picture>
    </div>
    <div class="index__news">
      <div class="index__news--title">NEWS</div>
      <ul class="index__news--line-up">
        <li v-for="news in newsList" class="index__news--list">
          {{ news.date }} {{ news.text }}
        </li>
      </ul>
    </div>
    <div class="index__top-tracks">
      <iframe style="border-radius:12px" src="https://open.spotify.com/embed/artist/5kyOw2diEub2x4dKLvjALa?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="false" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
    </div>
  </div>
</template>

<style scoped lang="scss">
.index {
  &__news {
    &--title {
      padding: 0 16px;
      color: var(--primary-color);
      font-size: 1.2em;
      font-weight: bold;
    }
    &--line-up {
      margin: 16px;
      padding: 0;
    }
    &--list {
      list-style-type: none;
    }
  }
}

@media screen and (max-width: 480px) {
  .index {
    &__news {
      &--title {
        text-align: center;
      }
    }
    &__top-tracks {
      margin: 0 5svw;
    }
  }
}
</style>