// main.js
import './style.css';
import { renderHome } from './pages/Home.js';
import { renderCasa } from './pages/Casa.js';
import { renderExterior } from './pages/Exterior.js';
import { renderExteriorGourmet } from './pages/ExteriorGourmet.js';
import { renderInterior } from './pages/Interior.js';
import { renderTurismo } from './pages/Turismo.js';
import { renderGuia } from './pages/Guia.js';
import { renderComics } from './pages/Comics.js';
import { renderDetail } from './pages/Detail.js';
import { setupModal, renderArticle } from './components/Modal.js';
import { setupChat } from './components/Chat.js';
import { getLanguage, setLanguage, t, getArticles } from './i18n/index.js';
import sharedData from './data/shared_data.json';
import contentEs from './data/content_es.json';
import contentEn from './data/content_en.json';
import contentFr from './data/content_fr.json';

const contents = {
  es: contentEs,
  en: contentEn,
  fr: contentFr
};

function getMergedData() {
  const lang = getLanguage();
  const currentContent = contents[lang] || contents.es;
  return {
    ...sharedData,
    articles: currentContent.articles,
    turismo: currentContent.turismo,
    interior: currentContent.interior,
    exterior: currentContent.exterior,
    exteriorGourmet: currentContent.exteriorGourmet,
    comics: currentContent.comics,
    lastUpdate: currentContent.lastUpdate
  };
}

// Global state for navigation
window.appData = getMergedData();
window.t = t;
window.appCurrentHash = 'home';
window.appPreviousHash = 'home';

// Router
const routes = {
  home: renderHome,
  casa: renderCasa,
  exterior: renderExterior,
  exterior_gourmet: renderExteriorGourmet,
  interior: renderInterior,
  turismo: renderTurismo,
  guia: renderGuia,
  comics: renderComics,
  detalle: renderDetail,
  articulo: () => {
    if (!window.selectedArticle) {
      window.location.hash = 'guia';
      return '';
    }
    return `
      <div class="fade-in" style="min-height: 100vh; padding-bottom: 120px;">
        ${renderArticle(window.selectedArticle)}
      </div>
    `;
  },
  chat: (data) => {
    window.openChat();
    return ''; // Chat is a modal
  }
};

function updateUILabels() {
  // Update bottom nav
  const navItems = document.querySelectorAll('.nav-item');
  const navKeys = ['home', 'house', 'chat', 'tourism', 'guide'];
  navItems.forEach((item, index) => {
    const span = item.querySelector('span');
    if (span) span.innerText = t(`nav.${navKeys[index]}`);
  });
}

function navigate() {
  let hash = window.location.hash.slice(1) || 'home';
  let routeHash = hash;

  // Track history for modal resets (don't track 'chat' as a main section)
  if (hash !== 'chat' && hash !== window.appCurrentHash) {
    window.appPreviousHash = window.appCurrentHash;
    window.appCurrentHash = hash;
  }

  if (hash.startsWith('turismo-')) {
    routeHash = 'turismo';
  }

  const renderFn = routes[routeHash];
  if (routeHash !== 'guia' && routeHash !== 'articulo') {
    window.guiaSubView = 'main';
  }

  if (renderFn) {
    const appContent = document.getElementById('main-content');
    const html = renderFn(window.appData);
    if (html !== '') {
      appContent.innerHTML = html;
      window.scrollTo(0, 0);
    }
  }

  // Update active state in bottom nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    const href = item.getAttribute('href');
    if (href === `#${hash}` ||
      (href === '#casa' && (hash === 'exterior' || hash === 'interior' || hash === 'exterior_gourmet')) ||
      (href === '#guia' && hash === 'articulo')) {
      item.classList.add('active');
    }
  });

  // Re-init lucide icons
  if (window.lucide) window.lucide.createIcons();
}

// Expose navigate globally so Guia.js sub-views can re-render without hash change
window.navigate = navigate;

// Event Handlers
window.handleArticleClick = (id) => {
  let article = window.appData.articles.find(a => a.id === id);

  // Fallback to Spanish if article is not translated
  if (!article) {
    article = contents.es.articles.find(a => a.id === id);
  }

  if (article) {
    window.selectedArticle = article;
    window.location.hash = 'articulo';
  } else {
    console.warn('Article not found:', id);
  }
};

window.openGallery = (sectionKey, config) => {
  // Store the config and navigate to detail page
  window.selectedDetail = {
    ...config,
    galleryKey: sectionKey
  };
  window.location.hash = 'detalle';
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupModal();
  setupChat();

  // Force Spanish and Home on entry as requested
  setLanguage('es');
  if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#home') {
    window.location.hash = 'home';
  }

  // Set initial active lang btn
  const lang = getLanguage();
  document.querySelectorAll('.lang-btn').forEach(btn => {
    if (btn.dataset.lang === lang) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  updateUILabels();

  window.addEventListener('hashchange', navigate);
  navigate();

  // Global event delegation
  document.body.addEventListener('click', (e) => {
    // Handle language selector
    const langBtn = e.target.closest('.lang-btn');
    if (langBtn) {
      const selectedLang = langBtn.dataset.lang;
      setLanguage(selectedLang);

      // Refresh app data for the new language
      window.appData = getMergedData();

      // Update UI
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      langBtn.classList.add('active');

      updateUILabels();
      if (window.updateChatTranslations) window.updateChatTranslations();
      navigate(); // Re-render current page
      return; // Stop here for language buttons
    }

    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');

    // Fix for navigation buttons not responding if hash is already active
    // This is crucial for pages like Turismo that have internal state (subviews) without hash changes
    if (href && href.startsWith('#') && window.location.hash === href) {
      if (href === '#chat') {
        if (window.openChat) window.openChat();
      } else {
        navigate(); // Re-render to reset internal page state (like Turismo subviews)
      }
      e.preventDefault();
      return;
    }

    // Handle special case for "comics" in home grid
    if (href === '#comics') {
      window.location.hash = 'comics';
      e.preventDefault();
      return;
    }
  });
});

// Carousel Dot Synchronization
document.getElementById('main-content').addEventListener('scroll', (e) => {
  const gallery = e.target.closest('.detail-gallery-container');
  if (gallery) {
    const scrollLeft = gallery.scrollLeft;
    const width = gallery.offsetWidth;
    const index = Math.round(scrollLeft / width);
    const indicators = gallery.nextElementSibling;
    if (indicators && indicators.classList.contains('gallery-indicators')) {
      indicators.querySelectorAll('.gallery-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    }
    // Hide swipe hint on scroll
    const hint = gallery.parentElement.querySelector('.swipe-hint');
    if (hint) {
      hint.style.opacity = '0';
      hint.style.pointerEvents = 'none';
    }
  }
}, true);
