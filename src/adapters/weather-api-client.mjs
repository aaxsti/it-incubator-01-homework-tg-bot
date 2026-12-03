import * as tokens from '../../token.mjs';

export const weatherApiClient = {
  conditionCodes: {
    clear: [1000],
    cloudy: [1003, 1006, 1009],
    fog: [1030, 1135, 1147],
    rain: [1063, 1072, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246],
    snow: [1066, 1069, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252, 1255, 1258, 1261, 1264],
    storm: [1087, 1273, 1276, 1279, 1282],
  },

  mapConditionType(code) {
    const entry = Object.entries(weatherApiClient.conditionCodes)
      .find(([, codes]) => codes.includes(code));
    return entry?.[0] ?? 'unknown';
  },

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

    const raw = await response.json();

    return {
      city: raw.location?.name ?? city,
      country: raw.location?.country ?? '',
      description: raw.current?.condition?.text ?? 'Unknown conditions',
      conditionType: weatherApiClient.mapConditionType(raw.current?.condition?.code),
      tempC: raw.current?.temp_c,
      feelsLikeC: raw.current?.feelslike_c,
      humidity: raw.current?.humidity,
      windKph: raw.current?.wind_kph,
    };
  },
};
