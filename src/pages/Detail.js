import { t } from '../i18n/index.js';

export function renderDetail(data) {
  let item = window.selectedDetail;
  if (!item) {
    window.location.hash = 'casa';
    return '';
  }

  // Refresh translations based on the current language data
  if (item.sectionType && item.configKey) {
    const currentSectionData = data[item.sectionType]?.sections?.[item.configKey];
    if (currentSectionData) {
      item = { ...item, ...currentSectionData };
    }
  }

  let images = [...(data.images[item.galleryKey] || [])];
  const firstImage = item.heroImage || images[0] || '';

  // Ensure firstImage is at the beginning and unique
  if (firstImage) {
    images = images.filter(img => img !== firstImage);
    images.unshift(firstImage);
  }
  images = [...new Set(images)];

  const detailsHtml = item.details?.length ? `
    <div style="margin-top: 32px; padding-top: 32px; border-top: 1px solid rgba(0,0,0,0.06);">
      <h3 style="font-size: 11px; font-weight: 800; color: var(--primary); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 24px; opacity: 0.8;">${t('common.infoAndEquipment')}</h3>
      <div style="display: grid; grid-template-columns: 1fr; gap: 12px;">
        ${item.details.map(d => `
          <div style="display: flex; align-items: center; gap: 14px; background: #f9f9f7; padding: 14px 18px; border-radius: 18px; border: 1px solid rgba(0,0,0,0.02);">
            <span style="font-size: 22px; line-height: 1;">${d.icon}</span>
            <span style="font-size: 15px; color: #444; font-weight: 500;">${d.text}</span>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  return `
    <div class="fade-in" style="padding-top: 80px; padding-bottom: 120px; max-width: 600px; margin: 0 auto; padding-left: 16px; padding-right: 16px;">
      
      <!-- Unified Premium Card -->
      <div style="background: white; border-radius: 40px; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.08); border: 1px solid rgba(0,0,0,0.03); position: relative;">
        
        <!-- Integrated Header -->
        <div style="padding: 32px 28px 24px; display: flex; align-items: center; gap: 16px;">
          <button onclick="window.history.back()" style="background: var(--primary); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%; width: 40px; height: 40px; flex-shrink: 0; transition: transform 0.2s ease; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="white" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
              <span>${t('casa.title')}</span>
              <span style="opacity: 0.5;">/</span>
              <span>${item.sectionType === 'interior' ? t('casa.interior') : t('casa.exterior')}</span>
            </div>
            <h2 style="font-size: 24px; font-weight: 800; color: var(--text-main); margin: 0; letter-spacing: -0.8px; line-height: 1.2;">${item.title}</h2>
          </div>
        </div>

        <!-- Hero Image / Gallery Carousel -->
        <div style="position: relative; overflow: hidden; background: #f0f0f0;">
          ${images.length > 1 ? `
            <div class="detail-gallery-container">
              ${images.map((img, idx) => `
                <div class="detail-gallery-item" id="gallery-item-${idx}">
                  <img src="${img}" alt="${item.title} - ${idx + 1}" loading="${idx === 0 ? 'eager' : 'lazy'}">
                </div>
              `).join('')}
            </div>
            <div class="gallery-indicators">
              ${images.map((_, idx) => `
                <div class="gallery-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></div>
              `).join('')}
            </div>
            <div class="swipe-hint">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="var(--primary)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          ` : `
            <div style="width: 100%; aspect-ratio: 16 / 10; overflow: hidden;">
              <img src="${firstImage}" alt="${item.title}" 
                   style="width: 100%; height: 100%; object-fit: cover; display: block; image-rendering: -webkit-optimize-contrast;">
            </div>
          `}
        </div>

        <!-- Content Area -->
        <div style="padding: 32px 28px 40px;">
          <p style="font-size: 17px; color: #555; line-height: 1.6; margin: 0; font-weight: 400;">
            ${item.desc}
          </p>
          ${detailsHtml}
        </div>

      </div>

      <!-- Footer indicator -->
      <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 40px; opacity: 0.2;">
        <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary);"></span>
        <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary);"></span>
        <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary);"></span>
      </div>

    </div>
  `;
}
