import { weatherApiClient } from '../adapters/weather-api-client.mjs';

export const showWeatherUseCase = {
  weatherEmojiByCondition: {
    '☀️': [1000],
    '☁️': [1003, 1006, 1009],
    '🌫️': [1030, 1135, 1147],
    '🌧️': [1063, 1072, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246],
    '❄️': [1066, 1069, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252, 1255, 1258, 1261, 1264],
    '⛈️': [1087, 1273, 1276, 1279, 1282],
  },
  getWeatherEmoji(code) {
    const condition = Object.entries(showWeatherUseCase.weatherEmojiByCondition)
      .find(([, codes]) => codes.includes(code));
    return condition?.[0] ?? '🌤️';
  },
  async execute(cityInput) {
    const city = String(cityInput ?? '').trim();
    if (!city) return { message: '⚠️ Usage: /weather <city> (e.g. /weather Istanbul).', isUserError: true };
    try {
      const result = await weatherApiClient.fetchWeather(city);
      if (!result) return { message: `📍 I could not find a city named "${city}".`, isUserError: true };
      const { location, current } = result;
      const description = current.condition?.text ?? 'Unknown conditions';
      const emoji = showWeatherUseCase.getWeatherEmoji(current.condition?.code);
      const place = [location.name, location.country].filter(Boolean).join(', ');
      return {
        message: `${emoji} Current weather in ${place}\n${description}\n🌡️ Temperature: ${current.temp_c}°C (feels like ${current.feelslike_c}°C)\n💧 Humidity: ${current.humidity}%\n💨 Wind: ${current.wind_kph} km/h`,
        isUserError: false,
      };
    } catch {
      return { message: '⚠️ Sorry, I could not fetch the weather right now. Please try again later.', isUserError: true };
    }
  },
};
