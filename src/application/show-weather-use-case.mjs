import { weatherApiClient } from '../adapters/weather-api-client.mjs';

export const showWeatherUseCase = {
  async execute(cityInput) {
    const city = String(cityInput ?? '').trim();
    if (!city) {
      return { ok: false, error: 'EMPTY_CITY', isUserError: true };
    }

    try {
      const weather = await weatherApiClient.fetchWeather(city);
      if (!weather) {
        return { ok: false, error: 'CITY_NOT_FOUND', city, isUserError: true };
      }

      return { ok: true, data: weather, isUserError: false };
    } catch {
      return { ok: false, error: 'SERVICE_UNAVAILABLE', isUserError: true };
    }
  },
};