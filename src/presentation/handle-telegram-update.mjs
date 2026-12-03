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
        '❓ Unknown command. Use /help to see the list of available commands.',
      );
      return;
    }

    const argument = text.slice(commandToken.length).trim();
    const rawResult = command === '/convert'
      ? await handler(...argument.split(/\s+/))
      : await handler(['/joke', '/weather'].includes(command) ? argument : undefined);

    const presenter = telegramUpdateHandler.presenters[command];
    const result = presenter ? presenter.format(rawResult) : rawResult;

    if (command === '/dog' && result.photoUrl) {
      await telegramApiClient.sendPhoto(message.chat.id, result.photoUrl, result.caption);
      return;
    }

    const replyText = typeof result === 'string' ? result : result?.message;
    if (!replyText) return;

    await telegramApiClient.sendMessage(message.chat.id, replyText);
  },
};
