// Home.js
import { t } from '../i18n/index.js';

export function renderHome(data) {
  const blocks = [
    {
      id: 'casa',
      title: t('home.grid.house'),
      desc: t('home.grid.house_desc'),
      image: '/images/(RESUMEN CASA)/piscina_695698cb48bc8.webp',
      link: '#casa'
    },
    {
      id: 'guia',
      title: t('home.grid.guide'),
      desc: t('home.grid.guide_desc'),
      image: '/images/(RESUMEN CASA)/salon_salon-chimenea.webp',
      link: '#guia'
    },
    {
      id: 'turismo',
      title: t('home.grid.tourism'),
      desc: t('home.grid.tourism_desc'),
      image: '/images/TURISMO.webp',
      link: '#turismo'
    },
    {
      id: 'chat',
      title: t('home.grid.chat'),
      desc: t('home.grid.chat_desc'),
      image: '/images/(RESUMEN CASA)/Retrato ALBA.png',
      link: '#chat'
    }
  ];

  const now = new Date();
  const hour = now.getHours();
  let greetingKey = 'home.greeting.morning';
  let iconPath = '<circle cx="12" cy="12" r="5" fill="currentColor" fill-opacity="0.2"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'; // sun
  let iconColor = '#EAB308'; // Amber 500

  if (hour >= 13 && hour < 21) {
    greetingKey = 'home.greeting.afternoon';
    iconPath = '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M2 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M20 12h2"/><path d="m17.66 17.66 1.41 1.41"/><path d="m6.34 17.66-1.41 1.41"/><path d="M12 20v2"/><path d="m9 16 3-3 3 3"/><path d="M12 13v9"/>'; // sunrise
    iconColor = '#F97316'; // Orange 500
  } else if (hour >= 21 || hour < 6) {
    greetingKey = 'home.greeting.night';
    iconPath = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="currentColor" fill-opacity="0.2"/><path d="M20 3v4"/><path d="M22 5h-4"/>'; // moon + star
    iconColor = '#6366F1'; // Indigo 500
  }

  return `
    <div class="home-page-container">
      <div class="hero-premium-v4 fade-in">
        <img src="${t('home.hero.image')}" alt="La Guía de Alba" class="home-hero-aerial">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <h1>${t('home.hero.title')}</h1>
          <p>${t('home.hero.subtitle')}</p>
        </div>
      </div>

      <div class="home-welcome-bar">
        <div style="text-align: left;">
          <h2>
            ${t(greetingKey)}
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 0 3px ${iconColor}44);">${iconPath}</svg>
          </h2>
          <p>
            ${t('home.greeting.welcome')}
          </p>
        </div>
        <div class="welcome-bar-icon-wrapper">
           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
        </div>
      </div>

      <!-- Main Action Grid (Premium Image Cards) -->
      <div class="home-grid fade-in">
        ${blocks.map(block => `
          <a href="${block.link}" class="premium-image-btn" id="block-${block.id}">
            <div class="card-bg" style="background-image: url('${block.image}')"></div>
            <div class="card-gradient"></div>
            <div class="card-text-content">
              <h3>${block.title}</h3>
              <p>${block.desc}</p>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

