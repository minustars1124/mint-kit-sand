<script setup lang="ts">
import PostList from '@/assets/json/posts.json';
useHead({
  title: 'Contact',
  meta: [
    {
      name: 'title',
      content: 'Mint kit sand Official Website'
    },
    {
      name: 'keyword',
      content: '渋谷系,アイドル,ポップス,ロック,シューゲイザー'
    },
    {
      name: 'viewport',
      content: 'width=device-width,initial-scale=1.0'
    }
  ]
})
useSeoMeta({
  title: 'Contact',
  description: '新宿発渋谷系アイドルポップロックシューゲイザーバンドMint kit sand（ミント・キット・サンド）の公式ウェブサイトです。バンド活動の最新情報を発信しています。',
  ogSiteName: 'Mint kit sand Official Website',
  ogUrl: 'https://mintkitsand.com/',
  ogType: 'article',
  ogTitle: 'Mint kit sandに連絡する',
  ogDescription: '新宿発渋谷系アイドルポップロックシューゲイザーバンドMint kit sand（ミント・キット・サンド）の公式ウェブサイトです。バンド活動の最新情報を発信しています。',
  ogImage: 'https://mintkitsand.com/static/images/logo.png',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://mintkitsand.com/static/images/logo.png',
  twitterSite: '@Mintkitsand',
  twitterTitle: 'Mint kit sandに連絡する',
  twitterDescription: '新宿発渋谷系アイドルポップロックシューゲイザーバンドMint kit sand（ミント・キット・サンド）の公式ウェブサイトです。バンド活動の最新情報を発信しています。',
});
interface Post {
  url: string,
  text: string,
}
const postList: Array<Post> = PostList.items;
</script>

<template>
  <div class="contact-index">
    <section class="contact-index__introduction">
      <h1 class="contact-index__introduction--title">Contact</h1>
    </section>
    <section class="contact-index__contact">
      ご連絡は<a href="mailto:mintkitsand@gmail.com" class="contact-index__contact--link">メール</a>もしくはXにてお願いいたします。
    </section>
    <section class="contact-index__x">
      <XPost v-for="post in postList" :key="post.url" :url="post.url" :text="post.text"/>
      <a href="https://x.com/Mintkitsand" target="_blank" rel="noopener" class="contact-index__x--button">
        <img src="../../assets/images/logo/x.svg" alt="" class="contact-index__x--icon"/>
        Xで最新情報を見る
      </a>
    </section>
  </div>
</template>

<style scoped lang="scss">
.contact-index {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  &__introduction {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    &--title {
      color: var(--primary-color);
      font-size: 3em;
    }
  }
  &__contact {
    &--link {
        color: var(--primary-color);
        &:hover {
            opacity: .6;
        }
    }
  }
  &__x {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    width: 100%;
    max-width: 550px;
    margin-bottom: 32px;
    &--button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 24px;
      color: var(--white);
      background-color: var(--primary-color);
      border-radius: 6px;
      text-decoration: none;
      &:hover {
        opacity: .6;
        transition: .2s;
      }
    }
    &--icon {
      width: 16px;
      height: auto;
    }
  }
}

@media screen and (max-width: 480px) {
  .contact-index {
    &__introduction {
      margin: 0 16px;
      &--title {
        font-size: 1.5em;
      }
    }
    &__x {
      width: 90svw;
    }
  }
}
</style>
