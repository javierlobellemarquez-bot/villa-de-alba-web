import { t } from '../i18n/index.js';

export function renderCasa(data) {
  // Use first image of 'exterior' and 'salon' as representative for macro-sections
  const getCoverImage = (key) => {
    return data.images[key]?.[0] || '';
  };

  const sections = [
    {
      id: 'exterior',
      title: t('casa.exterior'),
      icon: '🌿',
      image: getCoverImage('exterior'),
      action: "window.location.hash = '#exterior'"
    },
    {
      id: 'interior',
      title: t('casa.interior'),
      icon: '🏠',
      image: getCoverImage('dormitorios'),
      action: "window.location.hash = '#interior'"
    }
  ];

  const cardsHtml = sections.map(section => `
    <a href="javascript:void(0)" onclick="${section.action}" class="premium-large-card">
      <div class="card-bg" style="background-image: url('${section.image}')"></div>
      <div class="card-gradient"></div>
      <div class="card-text-content">
        <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
          <h3><span style="margin-right: 8px;">${section.icon}</span>${section.title}</h3>
          <i data-lucide="chevron-right" style="color: rgba(255,255,255,0.8); width: 24px; height: 24px;"></i>
        </div>
      </div>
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
          <h2 style="font-size: 36px; font-weight: 900; color: var(--primary); letter-spacing: 1.5px; text-transform: uppercase; margin: 0;">${t('casa.title')}</h2>
          <div style="width: 40px; height: 4px; background-color: #94a87c; margin: 6px auto 0; border-radius: 2px;"></div>
        </div>
        
        <div style="width: 44px;"></div> <!-- Invisible Spacer for Balance -->
      </div>
      
      <div style="text-align: center; margin-bottom: 24px; padding: 0 20px;">
        <p style="font-size: 16px; color: var(--text-muted); line-height: 1.6; margin: 0;">
          ${t('casa.subtitle')}
        </p>
        <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 20px;">
          <span style="display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--primary); opacity: 0.3;"></span>
          <span style="display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--primary); opacity: 0.6;"></span>
          <span style="display: block; width: 32px; height: 3px; border-radius: 3px; background: var(--primary);"></span>
          <span style="display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--primary); opacity: 0.6;"></span>
          <span style="display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--primary); opacity: 0.3;"></span>
        </div>
      </div>
      
      <div style="display: flex; flex-direction: column; gap: 24px; padding: 0 4px;">
        ${cardsHtml}
      </div>
    </div>
  `;
}
