import { t } from '../i18n/index.js';

export function renderExterior(data) {
  const exteriorData = data.exterior;
  if (!exteriorData) return '';

  // Store configs globally so onclick can reference safely
  window._exteriorConfigs = {
    piscina: {
      ...exteriorData.sections.piscina,
      heroImage: '/images/piscina/piscina-cascada.webp',
      sectionType: 'exterior',
      configKey: 'piscina'
    },
    recreo: {
      ...exteriorData.sections.recreo,
      heroImage: '/images/recreo/zona-recreativa-con-futbolin.webp',
      sectionType: 'exterior',
      configKey: 'recreo'
    },
    parque_infantil: {
      ...exteriorData.sections.parque_infantil,
      heroImage: '/images/parque_infantil/parque-infantil-privado.webp',
      sectionType: 'exterior',
      configKey: 'parque_infantil'
    },
    exterior_gourmet: {
      ...exteriorData.sections.exterior_gourmet,
      heroImage: '/images/exterior/Barra-Barbacoa.webp',
      sectionType: 'exterior',
      configKey: 'exterior_gourmet'
    },
    bano_ext: {
      ...exteriorData.sections.bano_ext,
      heroImage: '/images/banos/Bano-exterior1.webp',
      sectionType: 'exterior',
      configKey: 'bano_ext'
    }
  };

  const sections = [
    { id: 'piscina', title: exteriorData.sections.piscina.title, image: '/images/piscina/piscina-cascada.webp', galleryKey: 'piscina', configKey: 'piscina', count: 6, subtitleKey: 'piscina' },
    { id: 'recreo', title: exteriorData.sections.recreo.title, image: '/images/recreo/zona-recreativa-con-futbolin.webp', galleryKey: 'recreo', configKey: 'recreo', isNew: true, count: 3, subtitleKey: 'recreo' },
    { id: 'parque', title: exteriorData.sections.parque_infantil.title, image: '/images/parque_infantil/parque-infantil-privado.webp', galleryKey: 'parque_infantil', configKey: 'parque_infantil', count: 3, subtitleKey: 'parque_infantil' },
    { id: 'exterior_gourmet', title: exteriorData.sections.exterior_gourmet.title, image: '/images/exterior/Barra-Barbacoa.webp', galleryKey: 'exterior', configKey: 'exterior_gourmet', subtitleKey: 'exterior_gourmet' },
    { id: 'bano_ext', title: exteriorData.sections.bano_ext.title, image: '/images/banos/Bano-exterior1.webp', galleryKey: 'banos', configKey: 'bano_ext', count: 2, subtitleKey: 'bano_ext' }
  ];

  const cardsHtml = sections.map(s => `
    <a href="${s.id === 'exterior_gourmet' ? '#exterior_gourmet' : 'javascript:void(0)'}"
       ${s.id !== 'exterior_gourmet' ? `onclick="window.openGallery('${s.galleryKey}', window._exteriorConfigs['${s.configKey}'])"` : ''}
       class="premium-img-list-item">
      <div style="position: relative; flex-shrink: 0;">
        <img src="${s.image}" alt="${s.title}" class="list-thumb-lg">
        ${s.isNew ? `
          <div class="new-badge">
            <span class="star-icon">★</span>
            <span>${t('casa.labels.new')}</span>
          </div>
        ` : ''}
      </div>
      <div class="content">
        <div class="title-with-subtitle">
          <span class="main-title" style="display: block; margin-bottom: 2px;">${s.title}</span>
          <div style="display: flex; align-items: center; gap: 6px;">
            <span class="micro-subtitle">${t('casa.subtitles.' + s.subtitleKey)}</span>
            ${s.id === 'exterior_gourmet' ? `
              <div class="open-section-btn">
                ${t('casa.labels.open_section')}
                <i data-lucide="arrow-right" style="width: 10px; height: 10px;"></i>
              </div>
            ` : (s.count ? `
              <div class="photo-counter">
                <i data-lucide="camera" style="width: 12px; height: 12px;"></i>
                <span>${s.count}</span>
              </div>
            ` : '')}
          </div>
        </div>
      </div>
      <i data-lucide="chevron-right" class="chevron" style="width: 20px; height: 20px;"></i>
    </a>
  `).join('');

  return `
    <div class="fade-in" style="padding-bottom: 180px;">
      <!-- Improved Header: Perfectly balanced -->
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; padding-top: 10px;">
        <button onclick="window.history.back()" style="background: var(--primary); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%; width: 44px; height: 44px; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        
        <div style="flex: 1; text-align: center;">
          <h2 style="font-size: 36px; font-weight: 900; color: var(--primary); letter-spacing: 1.5px; text-transform: uppercase; margin: 0;">${exteriorData.title}</h2>
          <div style="width: 40px; height: 4px; background-color: #94a87c; margin: 6px auto 0; border-radius: 2px;"></div>
        </div>
        
        <div style="width: 44px;"></div> <!-- Invisible Spacer for Balance -->
      </div>


      
      <div style="text-align: center; margin-bottom: 24px; padding: 0 20px;">
        <p style="font-size: 16px; color: var(--text-muted); line-height: 1.6; margin: 0;">
          ${exteriorData.subtitle.replace(/\n/g, '<br>')}
        </p>
        <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 20px;">
          <span style="display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--primary); opacity: 0.3;"></span>
          <span style="display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--primary); opacity: 0.6;"></span>
          <span style="display: block; width: 32px; height: 3px; border-radius: 3px; background: var(--primary);"></span>
          <span style="display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--primary); opacity: 0.6;"></span>
          <span style="display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--primary); opacity: 0.3;"></span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 20px; padding: 0 4px;">
        ${cardsHtml}
      </div>
    </div>
  `;
}
