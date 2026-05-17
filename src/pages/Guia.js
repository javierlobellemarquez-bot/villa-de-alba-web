import { t } from '../i18n/index.js';

export function renderGuia(data) {
  const sections = [
    {
      title: t('guia.sections.arrival'),
      items: [
        { id: 'directions-and-access', title: t('guia.items.directions'), icon: 'map-pin', subtitle: t('guia.subtitles.directions') },
        { id: 'check-in-process', title: t('guia.items.checkin'), icon: 'key', subtitle: t('guia.subtitles.checkin') }
      ]
    },
    {
      title: t('guia.sections.connectivity'),
      items: [
        { id: 'wifi-access', title: t('guia.items.wifi'), icon: 'wifi', subtitle: t('guia.subtitles.wifi') },
        { id: 'emergency-contacts', title: t('guia.items.emergency'), icon: 'phone', subtitle: t('guia.subtitles.emergency') }
      ]
    },
    {
      title: t('guia.sections.safety'),
      items: [
        { id: 'parties-and-noise', title: t('guia.items.rulesNoise'), icon: 'users', subtitle: t('guia.subtitles.rules') },
        { id: 'resource-conservation', title: t('guia.items.responsible'), icon: 'leaf', subtitle: t('guia.subtitles.responsible') },
        { id: 'fireplace-instructions', title: t('guia.items.safety'), icon: 'shield-check', subtitle: t('guia.subtitles.safety') }
      ]
    },
    {
      title: t('guia.sections.usage'),
      items: [
        { id: 'kitchen-inventory', title: t('guia.items.inventory'), icon: 'home', subtitle: t('guia.subtitles.inventory') },
        { id: 'waste-management', title: t('guia.items.waste'), icon: 'recycle', subtitle: t('guia.subtitles.waste') },
        { id: 'electric-car-charger-overload', title: t('guia.items.charger'), icon: 'battery-charging', subtitle: t('guia.subtitles.charger') }
      ]
    },
    {
      title: t('guia.sections.checkout'),
      items: [
        { id: 'check-out-checklist', title: t('guia.items.checkout'), icon: 'door-closed', subtitle: t('guia.subtitles.checkout') }
      ]
    }
  ];

  const contentHtml = sections.map(section => `
    <div class="category-section" style="margin-bottom: 24px;">
      <div class="section-title" style="margin-bottom: 12px; color: var(--primary); font-size: 13px; font-weight: 700; letter-spacing: 1px; opacity: 0.8;">
        ${section.title}
      </div>
      <div class="articles-list">
        ${section.items.map(item => `
          <a href="javascript:void(0)" class="premium-list-item" 
             onclick="handleArticleClick('${item.id}')">
             <div class="icon-wrapper">
              <i data-lucide="${item.icon}" style="width: 20px; height: 20px;"></i>
            </div>
            <div class="content">
              <div class="title">${item.title}</div>
              <div class="subtitle">${item.subtitle}</div>
            </div>
            <div class="chevron">
              <i data-lucide="chevron-right" style="width: 20px; height: 20px;"></i>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `).join('');

  return wrapView(t('home.grid.guide'), t('home.hero.subtitle'), contentHtml, "window.location.hash = 'home'");

  function wrapView(title, subtitle, content, backAction) {
    return `
      <div class="fade-in">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; padding-top: 18px;">
          <button onclick="${backAction}" style="background: var(--primary); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%; width: 44px; height: 44px; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          
          <div style="flex: 1; text-align: center;">
            <h2 style="font-size: 38px; font-weight: 900; color: var(--primary); letter-spacing: 1.5px; text-transform: uppercase; margin: 0; line-height: 1.1;">${title}</h2>
            <div style="width: 40px; height: 4px; background-color: #94a87c; margin: 6px auto 0; border-radius: 2px;"></div>
          </div>
          
          <div style="width: 44px;"></div>
        </div>
        
        <div style="text-align: center; margin-bottom: 24px; padding: 0 20px;">
          <p style="font-size: 15px; color: var(--text-muted); line-height: 1.4; margin: 0;">
            ${subtitle}
          </p>
        </div>

        ${content}
      </div>
    `;
  }
}
