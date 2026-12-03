import { dogApiClient } from '../adapters/dog-api-client.mjs';

export const showDogUseCase = {
  async execute() {
    try {
      const photoUrl = await dogApiClient.fetchRandomImage();
      return {
        ok: true,
        data: { photoUrl },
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
