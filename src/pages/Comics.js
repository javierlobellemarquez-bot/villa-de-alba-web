export function renderComics(data) {
  const comicsData = data.comics;
  if (!comicsData) return '';

  return `
    <div class="fade-in">
      <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 24px;">
        <button onclick="window.history.back()" style="background: var(--primary); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%; width: 36px; height: 36px; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-top: 2px;">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="white" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <div>
          <h2 style="font-size: 24px; font-weight: 800; color: var(--primary); letter-spacing: -0.5px; margin-bottom: 4px;">${comicsData.title}</h2>
          <p style="font-size: 14px; color: var(--text-muted); margin: 0;">${comicsData.subtitle}</p>
        </div>
      </div>

      <div class="comics-grid" style="display: grid; grid-template-columns: 1fr; gap: 16px;">
        ${comicsData.items.map(comic => `
          <a href="/pdfs/${comic.filename}" target="_blank" class="card comic-item" style="text-decoration: none; color: inherit; display: flex; align-items: center; gap: 20px;">
            <div style="background: rgba(85, 107, 47, 0.1); width: 80px; height: 100px; display: flex; align-items: center; justify-content: center; border-radius: 8px;">
              <i data-lucide="${comic.icon}" style="width: 32px; height: 32px; color: var(--primary);"></i>
            </div>
            <div style="flex: 1;">
              <div style="font-weight: 700; font-size: 16px; margin-bottom: 4px;">${comic.title}</div>
              <div style="font-size: 12px; color: var(--text-muted);">${comicsData.readPdf}</div>
            </div>
            <i data-lucide="external-link" style="width: 16px; height: 16px; color: var(--text-muted);"></i>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}
