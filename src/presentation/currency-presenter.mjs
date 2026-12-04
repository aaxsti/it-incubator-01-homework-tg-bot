const usage = 'Формат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR';
const amountFormat = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 21 });
const conversionFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 });
const rateFormat = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 21, useGrouping: false });

export const currencyPresenter = {
  format(result) {
    if (!result.ok) {
      const errors = {
        INVALID_INPUT: `🤔 Не понял запрос.\n${usage}`,
        UNKNOWN_CURRENCY: `❌ Не знаю такую валюту (${result.currency}).\n${usage}`,
        RATE_UNAVAILABLE: '⚠️ Сервис курсов сейчас недоступен, попробуй позже.',
      };
      return errors[result.error] ?? errors.RATE_UNAVAILABLE;
    }

    const { amount, from, to, convertedAmount, rate, date } = result.data;
    return `💱 ${amountFormat.format(amount)} ${from} = ${conversionFormat.format(convertedAmount)} ${to}\nКурс на ${date}: 1 ${from} = ${rateFormat.format(rate)} ${to}`;
  },
};
