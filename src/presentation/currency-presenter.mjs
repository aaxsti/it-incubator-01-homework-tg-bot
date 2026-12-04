export const currencyPresenter = {
  format(result) {
    if (!result.ok) {
      const errors = {
        INVALID_INPUT: '⚠️ Использование: /convert <сумма> <исходная валюта> <целевая валюта> (например, /convert 10 USD EUR).',
        RATE_UNAVAILABLE: `⚠️ Не удалось получить курс обмена ${result.from} на ${result.to}.`,
      };
      return errors[result.error] ?? '⚠️ Не удалось конвертировать валюту.';
    }

    const { amount, from, to, convertedAmount } = result.data;
    return `💱 ${amount} ${from} = ${convertedAmount.toFixed(2)} ${to}`;
  },
};
