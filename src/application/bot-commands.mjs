import { convertCurrencyUseCase } from './convert-currency-use-case.mjs';
import { showDogUseCase } from './show-dog-use-case.mjs';
import { showFactUseCase } from './show-fact-use-case.mjs';
import { showJokeUseCase } from './show-joke-use-case.mjs';
import { showWeatherUseCase } from './show-weather-use-case.mjs';
import { showCommandsUseCase } from './show-commands-use-case.mjs';

export const botCommands = {
  async execute(command, argument, firstName) {
    switch (command) {
      case '/start': return { command, result: botCommands.start(firstName) };
      case '/convert': return { command, result: await botCommands.convert(...argument.split(/\s+/)) };
      case '/weather': return { command, result: await botCommands.weather(argument) };
      case '/joke': return { command, result: await botCommands.joke(argument) };
      case '/dog': return { command, result: await botCommands.dog() };
      case '/fact': return { command, result: await botCommands.fact() };
      default: return { command: '/help', result: botCommands.help() };
    }
  },
  start(firstName) {
    return {
      ok: true,
      data: {
        firstName: typeof firstName === 'string' ? firstName.trim() : '',
        examples: showCommandsUseCase.commands.map(({ name, example }) => example ?? name),
      },
    };
  },
  convert(...args) { return convertCurrencyUseCase.execute(...args); },
  weather(city) { return showWeatherUseCase.execute(city); },
  joke(category) { return showJokeUseCase.execute(category); },
  dog() { return showDogUseCase.execute(); },
  fact() { return showFactUseCase.execute(); },
  help() { return showCommandsUseCase.execute(); },
};
