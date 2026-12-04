import { weatherApiClient } from '../adapters/weather-api-client.mjs';

export const showWeatherUseCase = {
  async execute(cityInput) {
    const city = String(cityInput ?? '').trim().replace(/\s+/g, ' ');
    if (!city) {
      return { ok: false, error: 'EMPTY_CITY' };
    }

    try {
      const weather = await weatherApiClient.fetchWeather(city);
      if (!weather) {
        return { ok: false, error: 'CITY_NOT_FOUND', city };
      }

      return { ok: true, data: weather };
    } catch {
      return { ok: false, error: 'SERVICE_UNAVAILABLE' };
    }
  },
};
