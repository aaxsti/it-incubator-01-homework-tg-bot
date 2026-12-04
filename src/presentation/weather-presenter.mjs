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
        EMPTY_CITY: '⚠️ Использование: /weather <город> (например, /weather Istanbul).',
        CITY_NOT_FOUND: `📍 Не удалось найти город «${result.city}».`,
        SERVICE_UNAVAILABLE: '⚠️ Не удалось получить погоду. Попробуйте позже.',
      };
      return errors[result.error] ?? errors.SERVICE_UNAVAILABLE;
    }

    const { data } = result;
    const emoji = weatherPresenter.emojiByCondition[data.conditionType] ?? '🌤️';
    const place = [data.city, data.country].filter(Boolean).join(', ');

    return `${emoji} Погода сейчас: ${place}\n${data.description}\n🌡️ Температура: ${data.tempC}°C (ощущается как ${data.feelsLikeC}°C)\n💧 Влажность: ${data.humidity}%\n💨 Ветер: ${data.windKph} км/ч`;
  },
};
