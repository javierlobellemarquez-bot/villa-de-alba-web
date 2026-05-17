import { t } from '../i18n/index.js';

export function setupModal() {
  const modalHtml = `
    <div id="app-modal" class="modal-overlay" style="
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.45);
      z-index: 1000;
      display: none;
      align-items: flex-end;
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
    ">
      <div class="modal-content" style="
        background: var(--bg-color);
        width: 100%;
        max-height: 92vh;
        border-radius: 28px 28px 0 0;
        padding: 0 0 40px;
        overflow-y: auto;
        position: relative;
        transform: translateY(100%);
        transition: transform 0.35s cubic-bezier(0.32, 0.72, 0, 1);
      ">
        <div id="modal-body"></div>
      </div>
    </div>
  `;

  if (!document.getElementById('app-modal')) {
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  const modal = document.getElementById('app-modal');
  const content = modal.querySelector('.modal-content');

  const closeModal = () => {
    content.style.transform = 'translateY(100%)';
    setTimeout(() => { modal.style.display = 'none'; }, 350);
  };

  // Pull-to-dismiss logic
  let startY = 0;
  let currentY = 0;
  let isDragging = false;

  content.addEventListener('touchstart', (e) => {
    if (content.scrollTop <= 0) {
      startY = e.touches[0].clientY;
      isDragging = true;
      content.style.transition = 'none';
    }
  }, { passive: true });

  content.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    currentY = e.touches[0].clientY;
    const deltaY = currentY - startY;
    if (deltaY > 0) {
      content.style.transform = `translateY(${deltaY}px)`;
    }
  }, { passive: true });

  content.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    const deltaY = currentY - startY;
    if (deltaY > 100) {
      closeModal();
    } else {
      content.style.transition = 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)';
      content.style.transform = 'translateY(0)';
    }
  });



  modal.onclick = (e) => { if (e.target === modal) closeModal(); };
  window.closeModal = closeModal;

  window.openModal = (html) => {
    document.getElementById('modal-body').innerHTML = html;
    modal.style.display = 'flex';
    setTimeout(() => {
      content.style.transition = 'transform 0.35s cubic-bezier(0.32, 0.72, 0, 1)';
      content.style.transform = 'translateY(0)';
    }, 10);
    if (window.lucide) window.lucide.createIcons();
  };
}

// ─── Article renderers ────────────────────────────────────────────────────────

function articleShell(iconName, title, accent, bodyHtml, footerNote = '') {
  return `
    <div style="background: var(--bg-color); margin: 0 -16px;">
      <!-- Header -->
      <div style="
        background: linear-gradient(135deg, ${accent}22 0%, ${accent}08 100%);
        border-bottom: 1px solid ${accent}22;
        padding: 24px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      ">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="
            width: 44px; height: 44px; border-radius: 14px;
            background: ${accent}; display: flex; align-items: center; justify-content: center;
            box-shadow: 0 4px 12px ${accent}55;
          ">
            <i data-lucide="${iconName}" style="width: 22px; height: 22px; color: white;"></i>
          </div>
          <h2 style="font-size: 20px; font-weight: 800; color: var(--text-color); margin: 0; letter-spacing: -0.3px;">${title}</h2>
        </div>

        <button onclick="window.location.hash = 'guia'" style="
          background: rgba(0,0,0,0.06); border: none; cursor: pointer;
          width: 32px; height: 32px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s ease;
        " onmouseover="this.style.background='rgba(0,0,0,0.1)'" onmouseout="this.style.background='rgba(0,0,0,0.06)'">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <!-- Drag handle -->
      <div style="width: 36px; height: 4px; background: rgba(0,0,0,0.1); border-radius: 2px; margin: 12px auto 0;"></div>
      <!-- Body -->
      <div style="padding: 16px 16px 8px;">
        ${bodyHtml}
      </div>
      ${footerNote ? `<p style="text-align: center; font-size: 13px; color: var(--text-muted); font-style: italic; margin: 8px 20px 0; line-height: 1.5;">${footerNote}</p>` : ''}
      <div style="height: 120px;"></div>
    </div>
  `;
}

function infoCard(label, labelColor, icon, text, subtext = '') {
  return `
    <div style="
      background: white; border-radius: 18px; padding: 16px 16px;
      margin-bottom: 12px; display: flex; align-items: flex-start; gap: 14px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
    ">
      <div style="font-size: 28px; flex-shrink: 0; margin-top: 2px;">${icon}</div>
      <div style="flex: 1; min-width: 0;">
        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.8px; color: ${labelColor}; text-transform: uppercase; margin-bottom: 5px; display: flex; align-items: center; gap: 5px;">
          <span style="width: 6px; height: 6px; border-radius: 50%; background: ${labelColor}; display: inline-block; flex-shrink: 0;"></span>
          ${label}
        </div>
        <div style="font-size: 15px; font-weight: 600; color: #2d2d2d; line-height: 1.45;">${text}</div>
        ${subtext ? `<div style="font-size: 13px; color: #888; margin-top: 4px; line-height: 1.4;">${subtext}</div>` : ''}
      </div>
    </div>
  `;
}

function alertCard(text, type = 'warning') {
  const styles = {
    warning: { bg: '#fff3cd', border: '#f59e0b', icon: '⚠️' },
    danger: { bg: '#fee2e2', border: '#ef4444', icon: '🔴' },
    info: { bg: '#e0f2fe', border: '#0ea5e9', icon: 'ℹ️' },
    success: { bg: '#d1fae5', border: '#10b981', icon: '✅' },
  };
  const s = styles[type] || styles.info;
  return `
    <div style="
      background: ${s.bg}; border-left: 4px solid ${s.border};
      border-radius: 0 12px 12px 0; padding: 12px 14px; margin-bottom: 12px;
      font-size: 13px; font-weight: 600; color: #333; line-height: 1.5;
    ">${s.icon} ${text}</div>
  `;
}

function copyCard(label, labelColor, icon, valueToCopy, textToDisplay = valueToCopy, highlight = false) {
  const bg = highlight ? labelColor : 'white';
  const textClr = highlight ? 'white' : '#2d2d2d';
  const labelClr = highlight ? 'rgba(255,255,255,0.9)' : labelColor;
  const subtextClr = highlight ? 'rgba(255,255,255,0.8)' : '#888';
  
  // Use a unique ID for the feedback
  const id = `copy-${Math.random().toString(36).substr(2, 9)}`;

  return `
    <div id="${id}" style="
      background: ${bg}; border-radius: 18px; padding: 18px 20px;
      margin-bottom: 14px; display: flex; align-items: center; gap: 16px;
      box-shadow: ${highlight ? `0 6px 16px ${labelColor}55` : '0 2px 12px rgba(0,0,0,0.06)'}; 
      cursor: pointer; transition: all 0.3s ease; position: relative; overflow: hidden;
    " onclick="
      navigator.clipboard.writeText('${valueToCopy}');
      const el = document.getElementById('${id}');
      const originalBg = el.style.background;
      const feedback = el.querySelector('.copy-feedback');
      
      el.style.background = '#dcfce7'; // Light green flash
      feedback.style.opacity = '1';
      feedback.style.transform = 'translateY(0)';
      
      setTimeout(() => {
        el.style.background = originalBg;
        feedback.style.opacity = '0';
        feedback.style.transform = 'translateY(10px)';
      }, 2000);
    ">
      <div style="font-size: 32px; flex-shrink: 0; display: flex; align-items: center;">${icon}</div>
      <div style="flex: 1; min-width: 0;">
        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.8px; color: ${labelClr}; text-transform: uppercase; margin-bottom: 5px; display: flex; align-items: center;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <span style="width: 6px; height: 6px; border-radius: 50%; background: ${highlight ? 'white' : labelColor}; display: inline-block; flex-shrink: 0;"></span>
            ${label}
          </div>
        </div>
        <div style="font-size: 18px; font-weight: 800; color: ${textClr}; line-height: 1.3;">${textToDisplay}</div>
        <div style="font-size: 13px; color: ${subtextClr}; margin-top: 6px; display: flex; align-items: center; gap: 6px; font-weight: 600;">
          <i data-lucide="copy" style="width: 16px; height: 16px; color: ${highlight ? 'white' : subtextClr}"></i>
          <span class="copy-label">${t('modal.copy')}</span>
        </div>
      </div>
      <!-- Feedback Label -->
      <div class="copy-feedback" style="
        position: absolute; top: 12px; right: 12px;
        background: #10b981; color: white; padding: 4px 10px;
        border-radius: 10px; font-size: 11px; font-weight: 800;
        opacity: 0; transform: translateY(10px); transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        display: flex; align-items: center; gap: 4px;
      ">
        <i data-lucide="check" style="width: 12px; height: 12px;"></i>
        ${t('modal.copied').toUpperCase()}
      </div>
    </div>
  `;
}

function timelineCard(title, titleColor, steps) {
  const stepsHtml = (Array.isArray(steps) ? steps : []).map((step, index) => `
    <div style="display: flex; position: relative; margin-bottom: ${index === steps.length - 1 ? '0' : '20px'};">
      <div style="flex-shrink: 0; display: flex; flex-direction: column; align-items: center; margin-right: 16px;">
        <div style="width: 12px; height: 12px; border-radius: 50%; background: #556b2f; margin-top: 4px; box-shadow: 0 0 0 4px #556b2f22;"></div>
        ${index === steps.length - 1 ? '' : `<div style="width: 2px; flex: 1; background: #e5e7eb; margin-top: 4px;"></div>`}
      </div>
      <div style="font-size: 14.5px; color: #4b5563; line-height: 1.5; padding-bottom: 4px;">
        ${step}
      </div>
    </div>
  `).join('');

  return `
    <div style="
      background: white; border-radius: 18px; padding: 20px 20px;
      margin-bottom: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06);
    ">
      <div style="font-size: 11px; font-weight: 800; letter-spacing: 0.8px; color: ${titleColor}; text-transform: uppercase; margin-bottom: 16px; display: flex; align-items: center; gap: 6px;">
        📍 ${title}
      </div>
      <div>
        ${stepsHtml}
      </div>
    </div>
  `;
}

// ─── Per-article visual templates ─────────────────────────────────────────────

const articleRenderers = {

  'wifi-access': () => articleShell('wifi', t('guia.items.wifi'), '#4f9cf9',
    copyCard(t('modal.labels.wifiNet'), '#4f9cf9', '📡', 'LaVilladeAlba', 'LaVilladeAlba') +
    copyCard(t('modal.labels.wifiPass'), '#f97316', '🔑', 'villadealba23', 'villadealba23', true) +
    infoCard(t('modal.labels.wifiQuick'), '#4f9cf9', '📱', t('modal.labels.wifiQuick')) +
    alertCard(t('modal.labels.wifiNote'), 'info')
  ),

  'directions-and-access': () => articleShell('map-pin', t('guia.items.directions'), '#f97316',
    infoCard(t('modal.labels.address'), '#f59e0b', '🏡', 'Carretera de Montefrío a Granada, km 5 - 18270 Montefrío (Granada)') +
    timelineCard(t('guia.subtitles.directions').toUpperCase(), '#f59e0b', t('modal.labels.directionsSteps')) +
    `<a href="https://maps.app.goo.gl/ZAnANDLYdUypaaa4A" target="_blank" rel="noopener noreferrer" onclick="window.open('https://maps.app.goo.gl/ZAnANDLYdUypaaa4A', '_blank'); return false;" style="
      display: flex; align-items: center; justify-content: center; gap: 8px;
      background: #0d9488; color: white; text-align: center;
      padding: 16px; border-radius: 16px; font-weight: 800; font-size: 15px;
      text-decoration: none; margin-bottom: 8px; letter-spacing: 0.5px;
      box-shadow: 0 4px 14px rgba(13, 148, 136, 0.4);
    ">
      <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>
      ${t('modal.googleMaps')}
    </a>`
  ),

  'check-in-process': () => articleShell('key', t('guia.items.checkin'), '#8b5cf6',
    infoCard(t('modal.labels.schedule'), '#8b5cf6', '🕒', t('modal.labels.checkinSchedule')) +
    infoCard(t('modal.labels.keys'), '#8b5cf6', '🗝️', t('modal.labels.checkinKeys'), t('modal.labels.checkinKeysSub')) +
    infoCard(t('modal.labels.deposit'), '#f59e0b', '💰', t('modal.labels.checkinDeposit'), t('modal.labels.checkinDepositSub')) +
    alertCard(t('modal.labels.checkinNote'), 'info')
  ),

  'check-out-checklist': () => articleShell('door-closed', t('guia.items.checkout'), '#ef4444',
    infoCard(t('modal.labels.schedule'), '#ef4444', '🚪', t('modal.labels.checkoutSchedule'), t('modal.labels.checkoutScheduleSub')) +
    infoCard(t('modal.labels.keys'), '#ef4444', '🗝️', t('modal.labels.checkoutKeys')) +
    infoCard(t('modal.labels.systems'), '#ef4444', '🔌', t('modal.labels.checkoutSystems')) +
    infoCard(t('modal.labels.closing'), '#ef4444', '🪟', t('modal.labels.checkoutClosing'), t('modal.labels.checkoutClosingSub')) +
    alertCard(t('modal.labels.checkoutNote'), 'info')
  ),

  'emergency-contacts': () => articleShell('phone', t('guia.items.emergency'), '#10b981',
    infoCard(t('modal.labels.host'), '#10b981', '👤', '659 12 52 50', t('modal.labels.emergencyHostSub')) +
    `<a href="tel:+34659125250" style="
      display: block; background: #10b981; color: white; text-align: center;
      padding: 13px; border-radius: 14px; font-weight: 700; font-size: 15px;
      text-decoration: none; margin-bottom: 16px; letter-spacing: 0.3px;
    ">📞 ${t('modal.callToHost')}</a>` +
    `<div style="font-size: 12px; font-weight: 700; color: #888; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 10px;">${t('modal.labels.emergencyGeneral').toUpperCase()}</div>` +
    infoCard(t('modal.labels.emergency'), '#ef4444', '🚨', '112', t('modal.labels.emergencyGeneral')) +
    infoCard(t('modal.labels.emergencia_sanitaria'), '#ef4444', '🏥', '061', t('modal.labels.emergencyHealth')) +
    infoCard(t('modal.labels.centro_salud'), '#10b981', '💊', '958 33 60 21', t('modal.labels.emergencyLocalHealth')) +
    infoCard(t('modal.labels.hospital'), '#3b82f6', '🚑', '958 02 32 00', t('modal.labels.emergencyHospital'))
  ),

  'parties-and-noise': () => articleShell('users', t('guia.items.rulesNoise'), '#8b5cf6',
    infoCard(t('modal.labels.capacity'), '#8b5cf6', '👥', '16 personas', t('modal.labels.rulesCapacitySub')) +
    infoCard(t('modal.labels.quietHours'), '#8b5cf6', '🌙', 'De 23:00 a 08:00', t('modal.labels.rulesQuietSub')) +
    infoCard(t('modal.labels.events'), '#ef4444', '🎉', t('modal.labels.rulesEvents')) +
    infoCard(t('modal.labels.smoking'), '#ef4444', '🚭', t('modal.labels.rulesSmokingSub')) +
    infoCard(t('modal.labels.pets'), '#ef4444', '🐶', t('modal.labels.rulesPets')) +
    alertCard(t('modal.labels.rulesNote'), 'danger'),
    t('modal.footerNotes.rules')
  ),

  'resource-conservation': () => articleShell('leaf', t('guia.items.responsible'), '#10b981',
    infoCard(t('modal.labels.water'), '#10b981', '💧', t('modal.labels.responsibleWaterSub')) +
    infoCard(t('modal.labels.electricity'), '#10b981', '💡', t('modal.labels.responsibleElectricity')) +
    infoCard(t('modal.labels.aerothermal'), '#10b981', '🌡️', t('modal.labels.responsibleAero'), t('modal.labels.responsibleAeroSub')) +
    infoCard(t('modal.labels.toilets'), '#f59e0b', '🚽', t('modal.labels.responsibleToilets'), t('modal.labels.responsibleToiletsSub')) +
    alertCard(t('modal.labels.responsibleNote'), 'info'),
    t('modal.footerNotes.responsible')
  ),

  'waste-management': () => articleShell('trash-2', t('guia.items.waste'), '#6b7280',
    infoCard(t('modal.labels.shortTermTrash'), '#b45309', '🗑️', t('modal.labels.shortTermTrash'), t('modal.labels.trashProvisionalSub')) +
    infoCard(t('modal.labels.longTermTrash'), '#16a34a', '♻️', t('modal.labels.longTermTrash'), t('modal.labels.trashFinalSub')) +
    infoCard(t('modal.labels.ashes'), '#ef4444', '🔥', t('modal.labels.trashAshesSub')) +
    alertCard(t('modal.labels.trashNote'), 'info'),
    t('modal.footerNotes.general')
  ),

  'fireplace-instructions': () => articleShell('shield-check', t('guia.items.safety'), '#f97316',
    infoCard(t('modal.labels.wood'), '#f97316', '🪵', t('modal.labels.wood'), t('modal.labels.safetyWoodSub')) +
    infoCard(t('modal.labels.glassDoor'), '#f97316', '🔥', t('modal.labels.glassDoor'), t('modal.labels.safetyDoorSub')) +
    infoCard(t('modal.labels.chimneyDraft'), '#f97316', '💨', t('modal.labels.chimneyDraft'), t('modal.labels.safetyDraftSub')) +
    infoCard(t('modal.labels.supervision'), '#ef4444', '👁️', t('modal.labels.safetySupervision')) +
    infoCard(t('modal.labels.poolSafety'), '#4f9cf9', '🏊', t('modal.labels.poolSafety'), t('modal.labels.safetyPoolSub')) +
    infoCard(t('modal.labels.extinguishers'), '#ef4444', '🧯', t('modal.labels.extinguishers'), t('modal.labels.safetyExtinguishers')) +
    alertCard(t('modal.labels.safetyEmergency'), 'danger')
  ),

  'kitchen-inventory': () => articleShell('utensils', t('guia.items.inventory'), '#8b5cf6',
    infoCard(t('modal.labels.tv'), '#3b82f6', '📺', t('modal.labels.tv'), t('modal.labels.inventoryTvSub')) +
    infoCard(t('modal.labels.kitchenInt'), '#8b5cf6', '🍳', t('modal.labels.kitchenInt'), t('modal.labels.inventoryKitchenSub')) +
    infoCard(t('modal.labels.kitchenExt'), '#10b981', '🔥', t('modal.labels.kitchenExt'), t('modal.labels.inventoryExteriorSub')) +
    infoCard(t('modal.labels.bathrooms'), '#06b6d4', '🚿', t('modal.labels.bathrooms'), t('modal.labels.inventoryBathroomsSub')) +
    alertCard(t('modal.labels.inventoryNote'), 'warning')
  ),

  'electric-car-charger-overload': () => articleShell('battery-charging', t('guia.items.charger'), '#4f9cf9',
    infoCard(t('modal.labels.chargerOperation'), '#4f9cf9', 'ℹ️', t('modal.labels.chargerOperation'), t('modal.labels.chargerOpSub')) +
    alertCard(t('modal.labels.chargerDanger'), 'danger') +
    infoCard(t('modal.labels.chargerCables'), '#10b981', '🔌', t('modal.labels.chargerCables'), t('modal.labels.chargerCablesSub')) +
    infoCard(t('modal.labels.restorePower'), '#f59e0b', '⚡', t('modal.labels.restorePower'), t('modal.labels.chargerRestoreSub')) +
    infoCard(t('modal.labels.reminders'), '#4f9cf9', '📝', t('modal.labels.reminders'), t('modal.labels.chargerRemindersSub'))
  ),

};

// Fallback: generic visual renderer from the article body text
function renderGenericArticle(article) {
  const accent = '#94a87c';
  const content = article.content || article.body || '';
  const lines = content.split('\n').filter(l => l.trim());

  let cardsHtml = '';
  let currentTitle = '';
  let currentItems = [];

  const flushGroup = () => {
    if (currentItems.length > 0) {
      cardsHtml += `
        <div style="
          background: white; border-radius: 18px; padding: 14px 16px;
          margin-bottom: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        ">
          ${currentTitle ? `<div style="font-size: 12px; font-weight: 700; letter-spacing: 0.8px; color: ${accent}; text-transform: uppercase; margin-bottom: 10px;">${currentTitle}</div>` : ''}
          ${currentItems.map(item => `
            <div style="font-size: 14px; color: #333; line-height: 1.6; padding: 4px 0; display: flex; gap: 8px; align-items: flex-start;">
              <span style="color: ${accent}; flex-shrink: 0; margin-top: 2px;">•</span>
              <span>${item}</span>
            </div>
          `).join('')}
        </div>
      `;
      currentItems = [];
      currentTitle = '';
    }
  };

  lines.forEach(line => {
    if (line.startsWith('# ')) {
      // skip main title (shown in header)
    } else if (line.startsWith('## ')) {
      flushGroup();
      currentTitle = line.replace('## ', '');
    } else if (line.startsWith('- ') || line.match(/^\d+\./)) {
      const clean = line.replace(/^- /, '').replace(/^\d+\. /, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      currentItems.push(clean);
    }
  });
  flushGroup();

  return articleShell(
    'book-open',
    article.title,
    accent,
    cardsHtml || `<p style="color:#666; font-size:15px; line-height:1.7;">${article.body.replace(/^# .+\n/, '').replace(/## .+\n/g, '').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').substring(0, 400)}...</p>`
  );
}

export function renderArticle(article) {
  if (!article) return '<p>Artículo no encontrado.</p>';
  const renderer = articleRenderers[article.id];
  return renderer ? renderer() : renderGenericArticle(article);
}
