import { botCommands } from '../application/bot-commands.mjs';
import { telegramApiClient } from '../adapters/telegram-api-client.mjs';
import { weatherPresenter } from './weather-presenter.mjs';
import { currencyPresenter } from './currency-presenter.mjs';
import { jokePresenter } from './joke-presenter.mjs';
import { commandsPresenter } from './commands-presenter.mjs';
import { dogPresenter } from './dog-presenter.mjs';
import { factPresenter } from './fact-presenter.mjs';
import { startPresenter } from './start-presenter.mjs';

export const telegramUpdateHandler = {
  presenters: {
    '/start': startPresenter,
    '/weather': weatherPresenter,
    '/convert': currencyPresenter,
    '/joke': jokePresenter,
    '/help': commandsPresenter,
    '/dog': dogPresenter,
    '/fact': factPresenter,
  },

  async handle(update) {
    const message = update?.message;
    const chatId = message?.chat?.id;
    if (!Number.isSafeInteger(chatId) || chatId === 0) return;

    const text = typeof message.text === 'string' ? message.text.trim() : '';
    const [commandToken] = text.split(/\s+/, 1);
    const incomingCommand = commandToken.split('@', 1)[0].toLowerCase();
    const argument = text.slice(commandToken.length).trim();
    const { command, result } = await botCommands.execute(incomingCommand, argument, message.from?.first_name);

    if (command === '/dog' && result.ok) {
      try {
        await telegramApiClient.sendPhoto(chatId, result.data.photoUrl);
      } catch {
        await telegramApiClient.sendMessage(chatId, dogPresenter.format({ error: 'PHOTO_SEND_FAILED' }));
      }
    } else {
      const presenter = telegramUpdateHandler.presenters[command];
      await telegramApiClient.sendMessage(chatId, presenter.format(result));
    }
  },
};
