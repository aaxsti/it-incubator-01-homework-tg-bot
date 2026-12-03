export const weatherPresenter = {
  emojiByCondition: {
    clear: '☀️',
    cloudy: '☁️',
    fog: '🌫️',
    rain: '🌧️',
    snow: '❄️',
    storm: '⛈️',
    unknown: '🌤️',
  },

  format(result) {
    if (!result.ok) {
      const errors = {
        EMPTY_CITY: '⚠️ Usage: /weather <city> (e.g. /weather Istanbul).',
        CITY_NOT_FOUND: `📍 I could not find a city named "${result.city}".`,
        SERVICE_UNAVAILABLE: '⚠️ Sorry, I could not fetch the weather right now. Please try again later.',
      };
      return {
        message: errors[result.error] ?? errors.SERVICE_UNAVAILABLE,
        isUserError: result.isUserError,
      };
    }

    const { data } = result;
    const emoji = weatherPresenter.emojiByCondition[data.conditionType] ?? '🌤️';
    const place = [data.city, data.country].filter(Boolean).join(', ');

    return {
      message: `${emoji} Current weather in ${place}\n${data.description}\n🌡️ Temperature: ${data.tempC}°C (feels like ${data.feelsLikeC}°C)\n💧 Humidity: ${data.humidity}%\n💨 Wind: ${data.windKph} km/h`,
      isUserError: false,
    };
  },
};
