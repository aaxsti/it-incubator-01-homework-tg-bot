import { jokeApiClient } from '../adapters/joke-api-client.mjs';

export const showJokeUseCase = {
  categories: ['Any', 'Programming', 'Misc', 'Dark', 'Pun', 'Spooky', 'Christmas'],

  async execute(categoryInput = 'Any') {
    const clean = String(categoryInput ?? '').trim();
    if (/\s/.test(clean)) return { ok: false, error: 'INVALID_INPUT' };

    const normalizedCategory = clean
      ? clean[0].toUpperCase() + clean.slice(1).toLowerCase()
      : 'Any';

    if (!showJokeUseCase.categories.includes(normalizedCategory)) {
      return {
        ok: false,
        error: 'NO_JOKES',
        category: clean,
      };
    }

    try {
      const joke = await jokeApiClient.fetchJoke(normalizedCategory);
      if (!joke) return { ok: false, error: 'NO_JOKES', category: clean || normalizedCategory };

      return {
        ok: true,
        data: joke,
      };
    } catch {
      return {
        ok: false,
        error: 'SERVICE_UNAVAILABLE',
      };
    }
  },
};
