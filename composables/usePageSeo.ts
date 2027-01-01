export const SITE_URL = 'https://mintkitsand.com';
const SITE_NAME = 'Mint kit sand Official Website';
const SITE_DESCRIPTION = '新宿発渋谷系アイドルポップロックシューゲイザーバンドMint kit sand（ミント・キット・サンド）の公式ウェブサイトです。バンド活動の最新情報を発信しています。';
const OG_IMAGE = SITE_URL + '/static/images/logo.png';

interface PageSeo {
  // ページの URL のパス（サーバーの仕様に合わせて末尾に / を付ける）
  path: string,
  // ブラウザのタブや検索結果に表示するタイトル（省略するとサイト名になる）
  title?: string,
  // SNS でシェアされた時のタイトル
  ogTitle: string,
  // ページの説明文（省略するとサイト共通の説明文になる）
  description?: string,
}

/**
 * ページごとのタイトル・説明文・正規 URL・OGP をまとめて設定します。
 */
export const usePageSeo = ({ path, title, ogTitle, description = SITE_DESCRIPTION }: PageSeo) => {
  const url = SITE_URL + path;
  useHead({
    title,
    link: [{ rel: 'canonical', href: url }],
  });
  useSeoMeta({
    description,
    ogSiteName: SITE_NAME,
    ogUrl: url,
    ogType: 'website',
    ogLocale: 'ja_JP',
    ogTitle,
    ogDescription: description,
    ogImage: OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterImage: OG_IMAGE,
    twitterSite: '@Mintkitsand',
    twitterTitle: ogTitle,
    twitterDescription: description,
  });
};
