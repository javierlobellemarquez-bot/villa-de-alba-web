import { t } from '../i18n/index.js';

export function renderExteriorGourmet(data) {
  const gourmetData = data.exteriorGourmet;
  if (!gourmetData) return '';

  const blocks = [
    {
      title: gourmetData.blocks.cocina_ext.title,
      image: '/images/exterior/Barra-Barbacoa3.webp',
      desc: gourmetData.blocks.cocina_ext.desc
    },
    {
      title: gourmetData.blocks.pergola.title,
      image: '/images/exterior/Aerea-Pergola.webp',
      desc: gourmetData.blocks.pergola.desc
    },
    {
      title: gourmetData.blocks.barbacoa.title,
      image: '/images/exterior/Barra-Barbacoa4.webp',
      desc: gourmetData.blocks.barbacoa.desc
    },
    {
      title: gourmetData.blocks.lenera.title,
      image: '/images/exterior/Lenera.jpg',
      desc: gourmetData.blocks.lenera.desc
    },
    {
      title: gourmetData.blocks.iluminacion.title,
      image: '/images/exterior/Barra-Barbacoa2.webp',
      desc: gourmetData.blocks.iluminacion.desc
    }
  ];

  const blocksHtml = blocks.map(block => `
    <div class="gourmet-block mini-block fade-in">
      <div class="gourmet-image-container small">
        <img src="${block.image}" alt="${block.title}" loading="lazy">
      </div>
      <div class="gourmet-content compact">
        <h3>${block.title}</h3>
        <p>${block.desc}</p>
      </div>
    </div>
  `).join('');

  return `
    <div class="fade-in" style="padding-bottom: 120px;">
      <!-- Unified Header perfectly balanced with breadcrumbs -->
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; padding-top: 10px;">
        <button onclick="window.history.back()" style="background: var(--primary); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%; width: 44px; height: 44px; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        
        <div style="flex: 1; text-align: center;">
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; display: flex; align-items: center; justify-content: center; gap: 6px;">
            <span>${t('casa.title')}</span>
            <span style="opacity: 0.5;">/</span>
            <span>${t('casa.exterior')}</span>
          </div>
          <h2 style="font-size: 30px; font-weight: 900; color: var(--primary); letter-spacing: -0.5px; margin: 0;">${gourmetData.title}</h2>
          <div style="width: 32px; height: 3px; background: var(--primary); border-radius: 2px; margin: 6px auto 10px;"></div>
          <p style="font-size: 14px; color: var(--text-muted); line-height: 1.5; margin: 0;">
            ${gourmetData.subtitle}
          </p>
        </div>
        
        <div style="width: 44px;"></div> <!-- Invisible Spacer for Balance -->
      </div>

      <div class="gourmet-blocks-container" style="display: flex; flex-direction: column; gap: 24px; margin-top: 32px;">
        ${blocksHtml}
      </div>
    </div>
  `;
}
