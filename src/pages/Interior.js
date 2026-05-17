import { t } from '../i18n/index.js';

export function renderInterior(data) {
  const interiorData = data.interior;
  if (!interiorData) return '';

  // Store configs globally so onclick can reference safely
  window._interiorConfigs = {
    salon: {
      ...interiorData.sections.salon,
      heroImage: '/images/salon/salon-comedor.webp',
      sectionType: 'interior',
      configKey: 'salon'
    },
    cocina: {
      ...interiorData.sections.cocina,
      heroImage: '/images/cocina/Cocina1.webp',
      sectionType: 'interior',
      configKey: 'cocina'
    },
    dormitorios: {
      ...interiorData.sections.dormitorios,
      heroImage: '/images/dormitorios/Dormitorio1-1.webp',
      sectionType: 'interior',
      configKey: 'dormitorios'
    },
    banos: {
      ...interiorData.sections.banos,
      heroImage: '/images/banos/Bano1.webp',
      sectionType: 'interior',
      configKey: 'banos'
    },
    lavadero: {
      ...interiorData.sections.lavadero,
      heroImage: '/images/cocina/Lavadero.webp',
      sectionType: 'interior',
      configKey: 'lavadero'
    },
    climatizacion: {
      ...interiorData.sections.climatizacion,
      heroImage: '/images/salon/dddd.webp',
      sectionType: 'interior',
      configKey: 'climatizacion'
    }
  };

  const sections = [
    { id: 'salon', title: interiorData.sections.salon.title, image: '/images/salon/salon-comedor.webp', galleryKey: 'salon', configKey: 'salon', count: 4, subtitleKey: 'salon' },
    { id: 'cocina', title: interiorData.sections.cocina.title, image: '/images/cocina/Cocina1.webp', galleryKey: 'cocina', configKey: 'cocina', count: 3, subtitleKey: 'cocina' },
    { id: 'dormitorios', title: interiorData.sections.dormitorios.title, image: '/images/dormitorios/Dormitorio1-1.webp', galleryKey: 'dormitorios', configKey: 'dormitorios', count: 17, subtitleKey: 'dormitorios' },
    { id: 'banos', title: interiorData.sections.banos.title, image: '/images/banos/Bano1.webp', galleryKey: 'banos_interior', configKey: 'banos', count: 5, subtitleKey: 'banos' },
    { id: 'lavadero', title: interiorData.sections.lavadero.title, image: '/images/cocina/Lavadero.webp', galleryKey: 'lavadero', configKey: 'lavadero', count: 1, subtitleKey: 'lavadero' },
    { id: 'climatizacion', title: interiorData.sections.climatizacion.title, image: '/images/salon/salon-chimenea.webp', galleryKey: 'climatizacion', configKey: 'climatizacion', count: 1, subtitleKey: 'climatizacion' }
  ];

  const cardsHtml = sections.map(s => `
    <a href="javascript:void(0)"
       onclick="window.openGallery('${s.galleryKey}', window._interiorConfigs['${s.configKey}'])"
       class="premium-img-list-item">
      <div style="position: relative; flex-shrink: 0;">
        <img src="${s.image}" alt="${s.title}" class="list-thumb-lg">
      </div>
      <div class="content">
        <div class="title-with-subtitle">
          <span class="main-title" style="display: block; margin-bottom: 2px;">${s.title}</span>
          <div style="display: flex; align-items: center; gap: 6px;">
            <span class="micro-subtitle">${t('casa.subtitles.' + s.subtitleKey)}</span>
            ${s.count ? `
              <div class="photo-counter">
                <i data-lucide="camera" style="width: 12px; height: 12px;"></i>
                <span>${s.count}</span>
              </div>
            ` : ''}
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
          <h2 style="font-size: 36px; font-weight: 900; color: var(--primary); letter-spacing: 1.5px; text-transform: uppercase; margin: 0;">${interiorData.title}</h2>
          <div style="width: 40px; height: 4px; background-color: #94a87c; margin: 6px auto 0; border-radius: 2px;"></div>
        </div>
        
        <div style="width: 44px;"></div> <!-- Invisible Spacer for Balance -->
      </div>


      
      <div style="text-align: center; margin-bottom: 24px; padding: 0 20px;">
        <p style="font-size: 16px; color: var(--text-muted); line-height: 1.6; margin: 0;">
          ${interiorData.subtitle.replace(/\n/g, '<br>')}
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
