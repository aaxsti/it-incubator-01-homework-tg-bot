import { randomBytes } from 'node:crypto';
import { Hono } from 'hono';
import { botCommands } from '../application/bot-commands.mjs';
import { telegramUpdateHandler } from './handle-telegram-update.mjs';

export const telegramMessageRouter = {
  hono: new Hono(),
  webhookSecret: randomBytes(32).toString('hex'),
};

telegramMessageRouter.hono.get('/start', (context) => {
  const rawResult = botCommands.start();
  const formatted = startPresenter.format(rawResult);
  return context.json({ message: formatted.message });
});
telegramMessageRouter.hono.get('/convert', async (context) => {
  const result = await botCommands.convert(
    context.req.query('amount'), context.req.query('from'), context.req.query('to'),
  );
  const formatted = currencyPresenter.format(result);
  return context.json({ message: formatted.message });
});
telegramMessageRouter.hono.get('/weather', async (context) => {
  const result = await botCommands.weather(context.req.query('city'));
  const formatted = weatherPresenter.format(result);
  return context.json({ message: formatted.message });
});
telegramMessageRouter.hono.get('/joke', async (context) => {
  const result = await botCommands.joke(context.req.query('category') ?? 'Any');
  const formatted = jokePresenter.format(result);
  return context.json({ message: formatted.message });
});
telegramMessageRouter.hono.get('/dog', async (context) => {
  const rawResult = await botCommands.dog();
  const formatted = dogPresenter.format(rawResult);
  return context.json(
    formatted.photoUrl
      ? { imageUrl: formatted.photoUrl, caption: formatted.caption }
      : { message: formatted.message },
  );
});
telegramMessageRouter.hono.post('/telegram/webhook', async (context) => {
  if (context.req.header('x-telegram-bot-api-secret-token') !== telegramMessageRouter.webhookSecret) {
    return context.json({ error: 'Unauthorized' }, 401);
  }
  await telegramUpdateHandler.handle(await context.req.json());
  return context.json({ ok: true });
});
