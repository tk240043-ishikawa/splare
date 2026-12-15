document.addEventListener('DOMContentLoaded', () => {
  // 外部リンクを自動で新しいタブで開く設定
  const externalLinks = document.querySelectorAll('a[href^="http"]');
  externalLinks.forEach(link => {
    if (!link.getAttribute('target')) {
      link.setAttribute('target', '_blank');
    }
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // 画像が見つからない場合のフォールバック（プレースホルダー表示）
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('error', function () {
      if (!this.dataset.fallbackApplied) {
        this.dataset.fallbackApplied = 'true';
        const altText = encodeURIComponent(this.alt || 'SPLARE');
        this.src = `https://placehold.co/600x400/eef1f8/707070?text=${altText}`;
      }
    });
  });
});

// カードクリックでのページ遷移用関数（必要に応じて使用）
function openDetail(pageUrl) {
  window.location.href = pageUrl;
}