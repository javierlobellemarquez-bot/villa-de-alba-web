// src/services/n8nService.js

/**
 * Endpoint del workflow de n8n usando el proxy de Vite para evitar CORS.
 */
const N8N_WEBHOOK_URL = import.meta.env.DEV 
  ? '/n8n-proxy/webhook/rag-agent-v3-input'
  : 'https://n8n2.lobelleia.org/webhook/rag-agent-v3-input';

const SESSION_KEY = 'villa_de_alba_session_id';

/**
 * Obtiene el sessionId persistente del localStorage o genera uno nuevo.
 */
export function getSessionId() {
  let sessionId = localStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = 'session_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    localStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
}

/**
 * Envía un mensaje al asistente conectado en n8n.
 * 
 * @param {string} message - Mensaje del usuario.
 * @param {string} sessionId - ID único de sesión para mantener el contexto.
 * @param {string} propertyId - ID de la propiedad (por defecto villa_de_alba).
 * @returns {Promise<Object>} - Respuesta del asistente.
 */
export async function sendMessageToAssistant(message, sessionId, propertyId = 'villa_de_alba') {
  const payload = {
    message,
    sessionId,
    propertyId
  };

  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const text = await response.text();
    console.log('N8N Raw Response:', text);
    
    try {
      return JSON.parse(text);
    } catch (e) {
      // Si no es JSON, devolvemos el texto tal cual
      return text;
    }
  } catch (error) {
    console.error('Error in n8nService:', error);
    throw error;
  }
}
