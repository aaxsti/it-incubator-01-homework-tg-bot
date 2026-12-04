import { randomBytes } from 'node:crypto';
import { Hono } from 'hono';
import { botCommands } from '../application/bot-commands.mjs';
import { currencyPresenter } from './currency-presenter.mjs';
import { dogPresenter } from './dog-presenter.mjs';
import { factPresenter } from './fact-presenter.mjs';
import { telegramUpdateHandler } from './handle-telegram-update.mjs';
import { jokePresenter } from './joke-presenter.mjs';
import { startPresenter } from './start-presenter.mjs';
import { weatherPresenter } from './weather-presenter.mjs';

export const telegramMessageRouter = {
  hono: new Hono(),
  webhookSecret: randomBytes(32).toString('hex'),
};

telegramMessageRouter.hono.get('/start', (context) => {
  const rawResult = botCommands.start();
  return context.json({ message: startPresenter.format(rawResult) });
});
telegramMessageRouter.hono.get('/convert', async (context) => {
  const result = await botCommands.convert(
    context.req.query('amount'), context.req.query('from'), context.req.query('to'),
  );
  return context.json({ message: currencyPresenter.format(result) });
});
telegramMessageRouter.hono.get('/weather', async (context) => {
  const result = await botCommands.weather(context.req.query('city'));
  return context.json({ message: weatherPresenter.format(result) });
});
telegramMessageRouter.hono.get('/joke', async (context) => {
  const result = await botCommands.joke(context.req.query('category') ?? 'Any');
  return context.json({ message: jokePresenter.format(result) });
});
telegramMessageRouter.hono.get('/dog', async (context) => {
  const result = await botCommands.dog();
  const text = dogPresenter.format(result);
  const photoUrl = result.ok ? result.data.photoUrl : undefined;
  return context.json(
    photoUrl ? { imageUrl: photoUrl, caption: text } : { message: text },
  );
});
telegramMessageRouter.hono.get('/fact', async (context) => {
  const result = await botCommands.fact();
  return context.json({ message: factPresenter.format(result) });
});
telegramMessageRouter.hono.post('/telegram/webhook', async (context) => {
  if (context.req.header('x-telegram-bot-api-secret-token') !== telegramMessageRouter.webhookSecret) {
    return context.json({ error: 'Не авторизован' }, 401);
  }
  try {
    await telegramUpdateHandler.handle(await context.req.json());
  } catch {
    console.warn('Не удалось обработать обновление Telegram.');
  }
  return context.json({ ok: true });
});
