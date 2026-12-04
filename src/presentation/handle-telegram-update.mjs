import { botCommands } from '../application/bot-commands.mjs';
import { telegramApiClient } from '../adapters/telegram-api-client.mjs';
import { weatherPresenter } from './weather-presenter.mjs';
import { currencyPresenter } from './currency-presenter.mjs';
import { jokePresenter } from './joke-presenter.mjs';
import { commandsPresenter } from './commands-presenter.mjs';
import { dogPresenter } from './dog-presenter.mjs';
import { startPresenter } from './start-presenter.mjs';

export const telegramUpdateHandler = {
  commandHandlers: {
    '/start': botCommands.start,
    '/convert': botCommands.convert,
    '/weather': botCommands.weather,
    '/joke': botCommands.joke,
    '/dog': botCommands.dog,
    '/help': botCommands.help,
  },

  presenters: {
    '/start': startPresenter,
    '/weather': weatherPresenter,
    '/convert': currencyPresenter,
    '/joke': jokePresenter,
    '/help': commandsPresenter,
    '/dog': dogPresenter,
  },

  async handle(update) {
    const message = update.message;
    const text = message?.text?.trim();
    if (!message?.chat?.id || !text) return;

    const [commandToken] = text.split(/\s+/, 1);
    const command = commandToken.split('@', 1)[0].toLowerCase();
    const handler = telegramUpdateHandler.commandHandlers[command];
    if (!handler) {
      await telegramApiClient.sendMessage(
        message.chat.id,
        '❓ Неизвестная команда. Введите /help, чтобы увидеть список доступных команд.',
      );
      return;
    }

    const argument = text.slice(commandToken.length).trim();
    const rawResult = command === '/convert'
      ? await handler(...argument.split(/\s+/))
      : await handler(['/joke', '/weather'].includes(command) ? argument : undefined);

    const presenter = telegramUpdateHandler.presenters[command];
    const replyText = presenter.format(rawResult);
    const photoUrl = command === '/dog' && rawResult.ok ? rawResult.data.photoUrl : undefined;

    if (photoUrl) {
      await telegramApiClient.sendPhoto(message.chat.id, photoUrl, replyText);
      return;
    }

    if (!replyText) return;

    await telegramApiClient.sendMessage(message.chat.id, replyText);
  },
};
