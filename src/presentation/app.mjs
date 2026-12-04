import { Hono } from 'hono';
import { telegramMessageRouter } from './telegram-message-router.mjs';

export const telegramBotApp = {
  hono: new Hono(),
};

telegramBotApp.hono.get('/health', (context) => context.json({ status: 'ok' }));
telegramBotApp.hono.route('/', telegramMessageRouter.hono);
