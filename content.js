function hideAds() {
  const selectors = [
    'ins.adsbygoogle',
    '.adsbygoogle',
    'iframe[src*="googlesyndication.com"]',
    'iframe[src*="doubleclick.net"]',
    'iframe[src*="googleadservices.com"]'
  ];

  selectors.forEach(sel => {
    const ads = document.querySelectorAll(sel);
    ads.forEach(ad => ad.style.display = "none");
  });
}

// Ẩn ngay khi load
hideAds();

// Theo dõi DOM (trường hợp quảng cáo load sau)
const observer = new MutationObserver(hideAds);
observer.observe(document.body, { childList: true, subtree: true });
