// SEO dinamis: judul, deskripsi, dan Open Graph/Twitter mengikuti modul yang sedang dibuka.
const SITE_NAME = 'Engineering Lab';

function setMeta(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
}

function applySeo(meta) {
    const title = `${meta.seoTitle} | ${SITE_NAME}`;
    document.title = title;
    setMeta('meta[name="description"]', meta.seoDescription);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', meta.seoDescription);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', meta.seoDescription);
}
