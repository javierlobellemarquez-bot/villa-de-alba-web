import { getSessionId, sendMessageToAssistant } from '../services/n8nService.js';
import { t } from '../i18n/index.js';

export function updateChatTranslations() {
  const title = document.getElementById('chat-title');
  const status = document.getElementById('chat-status');
  const welcome = document.getElementById('chat-welcome-msg');
  const input = document.getElementById('chat-input');

  if (title) title.innerText = t('home.grid.chat');
  if (status) status.innerText = t('chat.online');
  if (welcome) welcome.innerText = t('chat.welcome');
  if (input) input.placeholder = t('chat.placeholder');

  // Update suggestions if they exist
  const suggestions = ['wifi', 'checkout', 'directions', 'eat'];
  suggestions.forEach(id => {
    const btn = document.getElementById(`suggest-${id}`);
    if (btn) btn.innerText = t(`chat.suggestions.${id}`);
  });
}

export function setupChat() {
  const chatHtml = `
    <div id="chat-overlay" class="modal-overlay" style="
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.5); z-index: 2000;
      display: none; align-items: flex-end;
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
    ">
      <div class="chat-content" style="
        background: var(--bg-color); width: 100%; height: 85vh;
        border-radius: 30px 30px 0 0; display: flex; flex-direction: column;
        transform: translateY(100%); transition: transform 0.3s ease-out;
      ">
        <div class="chat-header" style="padding: 24px; border-bottom: 1px solid rgba(0,0,0,0.05); display: flex; align-items: center; justify-content: space-between;">
           <div style="display: flex; align-items: center; gap: 12px;">
             <div style="background: var(--primary); color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
               <i data-lucide="sparkles" style="width: 20px; height: 20px;"></i>
             </div>
             <div>
               <div id="chat-title" style="font-weight: 700; font-size: 16px;">${t('home.grid.chat')}</div>
               <div id="chat-status" style="font-size: 11px; color: var(--accent); font-weight: 600;">${t('chat.online')}</div>
             </div>
           </div>
           <button id="chat-close" style="background: rgba(0,0,0,0.05); border: none; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
             <i data-lucide="x" style="width: 18px; height: 18px;"></i>
           </button>
        </div>
        
        <div id="chat-messages" style="flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px;">
          <div class="message-bot" style="background: #f0f0f0; padding: 12px 16px; border-radius: 18px 18px 18px 4px; align-self: flex-start; max-width: 80%; font-size: 14px;">
            <span id="chat-welcome-msg">${t('chat.welcome')}</span>
          </div>
          
          <!-- Suggested Questions -->
          <div id="chat-suggestions" style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px;">
            ${['wifi', 'checkout', 'directions', 'eat'].map(id => `
              <button class="chat-suggestion-btn" id="suggest-${id}" data-msg="${t(`chat.suggestions.${id}`)}" style="
                background: white; border: 1px solid var(--primary); color: var(--primary);
                padding: 10px 16px; border-radius: 20px; font-size: 13px; font-weight: 600;
                text-align: left; cursor: pointer; transition: all 0.2s;
                width: fit-content;
              ">
                ${t(`chat.suggestions.${id}`)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="chat-input-area" style="padding: 20px; border-top: 1px solid rgba(0,0,0,0.05); display: flex; gap: 12px; background: white; padding-bottom: 40px;">
          <input type="text" id="chat-input" placeholder="${t('chat.placeholder')}" style="flex: 1; border: 1px solid rgba(0,0,0,0.1); padding: 12px 16px; border-radius: 24px; outline: none; font-family: inherit;">
          <button id="chat-send" style="background: var(--primary); border: none; width: 44px; height: 44px; border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center;">
            <i data-lucide="send" style="width: 20px; height: 20px;"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  if (!document.getElementById('chat-overlay')) {
    document.body.insertAdjacentHTML('beforeend', chatHtml);
  }

  const overlay = document.getElementById('chat-overlay');
  const content = overlay.querySelector('.chat-content');
  const closeBtn = document.getElementById('chat-close');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const messages = document.getElementById('chat-messages');

  const closeChat = () => {
    content.style.transform = 'translateY(100%)';
    setTimeout(() => { 
      overlay.style.display = 'none'; 
      // Reset hash to current section (the one we were in before opening chat)
      if (window.location.hash === '#chat') {
        window.location.hash = window.appCurrentHash || 'home';
      }
    }, 300);
  };

  closeBtn.onclick = closeChat;

  const appendMessage = (text, isBot = true) => {
    const msg = document.createElement('div');
    msg.style.padding = '12px 16px';
    msg.style.borderRadius = isBot ? '18px 18px 18px 4px' : '18px 18px 4px 18px';
    msg.style.alignSelf = isBot ? 'flex-start' : 'flex-end';
    msg.style.maxWidth = '80%';
    msg.style.fontSize = '14px';
    msg.style.background = isBot ? '#f0f0f0' : 'var(--primary)';
    msg.style.color = isBot ? 'inherit' : 'white';
    msg.innerText = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  };

  const handleSend = async () => {
    const text = input.value.trim();
    if (!text || input.disabled) return;

    // Disable UI to prevent duplicate questions
    input.disabled = true;
    sendBtn.disabled = true;
    sendBtn.style.opacity = '0.5';
    sendBtn.style.cursor = 'not-allowed';

    appendMessage(text, false);
    input.value = '';

    // Mostrar estado de carga
    const typing = document.createElement('div');
    typing.id = 'chat-typing-indicator';
    typing.style.padding = '8px 16px';
    typing.style.fontSize = '12px';
    typing.style.color = 'var(--accent)';
    typing.style.fontStyle = 'italic';
    typing.innerText = t('chat.typing');
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    try {
      const sessionId = getSessionId();
      const response = await sendMessageToAssistant(text, sessionId, 'villa_de_alba');

      // Eliminar indicador de carga
      const indicator = document.getElementById('chat-typing-indicator');
      if (indicator) indicator.remove();

      // Sistema de extracción ultra-robusto
      let botResponse = null;

      if (typeof response === 'string') {
        botResponse = response;
      } else {
        const result = Array.isArray(response) ? response[0] : response;

        // 1. Buscamos en la rama RAG (response.response.answer)
        // 2. Buscamos en la rama Social (puedes tener 'message' o 'text' o 'output')
        botResponse = (result.response && result.response.answer) ||
          result.answer ||
          result.output ||
          result.message ||
          result.text ||
          (typeof result.response === 'string' ? result.response : null) ||
          (typeof result === 'string' ? result : null);
      }

      if (botResponse && typeof botResponse === 'string') {
        appendMessage(botResponse, true);
      } else {
        console.error('Error de extracción. Datos:', response);
        const debugInfo = JSON.stringify(response);
        appendMessage(`Recibido: ${debugInfo.substring(0, 200)}...`, true);
      }

    } catch (e) {
      const indicator = document.getElementById('chat-typing-indicator');
      if (indicator) indicator.remove();

      appendMessage(t('chat.error'), true);
      console.error('Chat error:', e);
    } finally {
      // Re-enable UI
      input.disabled = false;
      sendBtn.disabled = false;
      sendBtn.style.opacity = '1';
      sendBtn.style.cursor = 'pointer';
      input.focus();
    }
  };

  sendBtn.onclick = handleSend;
  input.onkeypress = (e) => { if (e.key === 'Enter') handleSend(); };

  // Setup suggestions click
  messages.addEventListener('click', (e) => {
    const btn = e.target.closest('.chat-suggestion-btn');
    if (btn) {
      const msg = btn.getAttribute('data-msg');
      input.value = msg;
      handleSend();
      // Hide suggestions after first interaction
      document.getElementById('chat-suggestions').style.display = 'none';
    }
  });



  window.openChat = () => {
    overlay.style.display = 'flex';
    setTimeout(() => { content.style.transform = 'translateY(0)'; }, 10);
    if (window.lucide) window.lucide.createIcons();
  };
}

window.updateChatTranslations = updateChatTranslations;
