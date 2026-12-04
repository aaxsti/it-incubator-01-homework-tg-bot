import { config } from '../config.mjs';
import { fetchWithTimeout } from './fetch-with-timeout.mjs';

export const telegramApiClient = {
  async call(method, body) {
    const response = await fetchWithTimeout(`https://api.telegram.org/bot${config.TELEGRAM_BOT_TOKEN}/${method}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) {
      throw new Error(`Telegram API ${method} failed: ${result.description ?? response.statusText}`);
    }
    return result.result;
  },
  sendMessage(chatId, text) {
    return telegramApiClient.call('sendMessage', { chat_id: chatId, text });
  },
  sendPhoto(chatId, photo) {
    return telegramApiClient.call('sendPhoto', { chat_id: chatId, photo });
  },
  setWebhook(url, secretToken) {
    return telegramApiClient.call('setWebhook', { url, secret_token: secretToken, allowed_updates: ['message'] });
  },
};
