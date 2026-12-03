import { jokeApiClient } from '../adapters/joke-api-client.mjs';

export const showJokeUseCase = {
  categories: ['Any', 'Programming', 'Misc', 'Dark', 'Pun', 'Spooky', 'Christmas'],

  async execute(categoryInput = 'Any') {
    const clean = String(categoryInput ?? '').trim();
    const normalizedCategory = clean
      ? clean[0].toUpperCase() + clean.slice(1).toLowerCase()
      : 'Any';

    if (!showJokeUseCase.categories.includes(normalizedCategory)) {
      return {
        ok: false,
        error: 'UNKNOWN_CATEGORY',
        allowedCategories: showJokeUseCase.categories,
        isUserError: true,
      };
    }

    try {
      const joke = await jokeApiClient.fetchJoke(normalizedCategory);
      return {
        ok: true,
        data: joke,
        isUserError: false,
      };
    } catch {
      return {
        ok: false,
        error: 'SERVICE_UNAVAILABLE',
        isUserError: true,
      };
    }
  },
};
