import { factApiClient } from '../adapters/fact-api-client.mjs';

export const showFactUseCase = {
  async execute() {
    try {
      const text = await factApiClient.fetchRandomFact();
      return { ok: true, data: { text } };
    } catch {
      return { ok: false, error: 'SERVICE_UNAVAILABLE' };
    }
  },
};
