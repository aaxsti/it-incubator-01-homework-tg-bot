import { serve } from '@hono/node-server';
import { config } from './config.mjs';
import { telegramApiClient } from './adapters/telegram-api-client.mjs';
import { telegramBotApp } from './presentation/app.mjs';
import { telegramMessageRouter } from './presentation/telegram-message-router.mjs';

export const telegramBotServer = {
  start() {
    const webhookUrl = new URL('/telegram/webhook', config.PUBLIC_BASE_URL).toString();
    const port = Number(config.PORT);

    serve({ fetch: (request) => telegramBotApp.hono.fetch(request), port }, async (info) => {
      console.log(`Server listening on http://localhost:${info.port}`);
      try {
        await telegramApiClient.setWebhook(webhookUrl, telegramMessageRouter.webhookSecret);
        console.log(`Telegram webhook registered at ${webhookUrl}`);
      } catch (error) {
        console.error('Could not register Telegram webhook:', error.message);
      }
    });
  },
};

telegramBotServer.start();
