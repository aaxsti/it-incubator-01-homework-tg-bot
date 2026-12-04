export const currencyPresenter = {
  format(result) {
    if (!result.ok) {
      const errors = {
        INVALID_INPUT: '⚠️ Usage: /convert <amount> <from currency> <to currency> (e.g. /convert 10 USD EUR).',
        RATE_UNAVAILABLE: `⚠️ Could not get an exchange rate for ${result.from} to ${result.to}.`,
      };
      return errors[result.error] ?? '⚠️ Currency conversion failed.';
    }

    const { amount, from, to, convertedAmount } = result.data;
    return `💱 ${amount} ${from} = ${convertedAmount.toFixed(2)} ${to}`;
  },
};