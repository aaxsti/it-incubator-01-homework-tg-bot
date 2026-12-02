import * as tokens from '../../token.mjs';

export const weatherApiClient = {
  async fetchWeather(city) {
    const key = tokens.WEATHER_API_KEY?.trim();
    if (!key) throw new Error('WEATHER_API_KEY is not configured in token.mjs');

    const url = new URL('https://api.weatherapi.com/v1/current.json');
    url.search = new URLSearchParams({ key, q: city });
    const response = await fetch(url);
    if (response.status === 400) {
      const body = await response.json();
      if (body.error?.code === 1006) return null;
    }
    if (!response.ok) throw new Error(`WeatherAPI.com returned ${response.status}`);

    return response.json();
  },
};
