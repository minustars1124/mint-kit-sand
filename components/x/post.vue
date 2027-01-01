<script setup lang="ts">
const WIDGETS_ID = 'x-widgets';
const WIDGETS_SRC = 'https://platform.twitter.com/widgets.js';
declare const window: Window & { twttr?: any };

defineProps({
  url: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
});
const root = ref<HTMLElement>();

onMounted(() => {
  // 読み込み済みの場合（他のページから戻ってきた時など）は、この要素だけを変換する
  if (window.twttr?.widgets) {
    window.twttr.widgets.load(root.value);
    return;
  }
  // 未読み込みの場合は、読み込み完了時に widgets.js が自動で変換する
  if (!document.getElementById(WIDGETS_ID)) {
    const script = document.createElement('script');
    script.id = WIDGETS_ID;
    script.src = WIDGETS_SRC;
    script.async = true;
    document.head.appendChild(script);
  }
});
</script>

<template>
  <div ref="root" class="x-post">
    <!-- 埋め込みが表示されるまでの間や、読み込めなかった場合はリンクとして表示される -->
    <blockquote class="twitter-tweet" data-lang="ja" data-dnt="true" data-align="center">
      <a :href="url">{{ text }}</a>
    </blockquote>
  </div>
</template>

<style scoped lang="scss">
.x-post {
  width: 100%;
  text-align: center;
}
</style>
