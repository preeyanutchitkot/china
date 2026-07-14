/**
 * Google Analytics 4 for this single-page application.
 * Set the Measurement ID in index.html: <meta name="google-analytics-id">.
 */
(() => {
  const measurementId = document
    .querySelector('meta[name="google-analytics-id"]')
    ?.content.trim();
  const enabled = /^G-[A-Z0-9]+$/i.test(measurementId || '')
    && measurementId !== 'G-XXXXXXXXXX';

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  window.trackEvent = (eventName, parameters = {}) => {
    if (!enabled) return;
    window.gtag('event', eventName, parameters);
  };

  window.trackPage = (viewName, pageTitle) => {
    if (!enabled) return;
    const virtualUrl = new URL(window.location.href);
    virtualUrl.hash = viewName;
    window.trackEvent('page_view', {
      page_title: pageTitle,
      page_location: virtualUrl.href,
      page_path: `/${viewName}`,
      view_name: viewName,
    });
  };

  if (!enabled) {
    console.info('[Analytics] ใส่ GA4 Measurement ID ใน index.html เพื่อเปิดใช้งาน');
    return;
  }

  // The official Google tag is loaded in <head>. This file adds SPA page views
  // and learning events without configuring the same tag a second time.
})();
