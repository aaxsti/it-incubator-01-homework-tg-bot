export const jokeApiClient = {
  async fetchJoke(category = 'Any') {
    const url = new URL(`https://v2.jokeapi.dev/joke/${encodeURIComponent(category)}`);
    url.searchParams.set('safe-mode', '');
    const response = await fetch(url);
    if (!response.ok) throw new Error(`JokeAPI request failed with status ${response.status}`);

    const raw = await response.json();
    if (raw.error) throw new Error(`JokeAPI returned an error: ${raw.message ?? 'Unknown error'}`);

    if (raw.type === 'single' && typeof raw.joke === 'string') {
      return { category: raw.category ?? category, lines: [raw.joke] };
    }
    if (raw.type === 'twopart' && typeof raw.setup === 'string' && typeof raw.delivery === 'string') {
      return { category: raw.category ?? category, lines: [raw.setup, raw.delivery] };
    }

    throw new Error('JokeAPI returned an unsupported joke format');
  },
};
