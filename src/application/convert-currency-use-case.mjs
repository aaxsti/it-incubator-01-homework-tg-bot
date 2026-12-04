import { frankfurterApiClient } from '../adapters/frankfurter-api-client.mjs';

export const convertCurrencyUseCase = {
  async execute(amountInput, fromInput, toInput) {
    const amount = Number(amountInput);
    const from = String(fromInput ?? '').trim().toUpperCase();
    const to = String(toInput ?? '').trim().toUpperCase();

    if (!Number.isFinite(amount) || amount <= 0 || !/^[A-Z]{3}$/.test(from) || !/^[A-Z]{3}$/.test(to)) {
      return { ok: false, error: 'INVALID_INPUT' };
    }

    try {
      const rate = from === to ? 1 : (await frankfurterApiClient.fetchExchangeRate(from, to)).rate;
      if (!Number.isFinite(rate)) {
        return { ok: false, error: 'RATE_UNAVAILABLE', from, to };
      }

      return {
        ok: true,
        data: {
          amount,
          from,
          to,
          rate,
          convertedAmount: amount * rate,
        },
      };
    } catch {
      return { ok: false, error: 'RATE_UNAVAILABLE', from, to };
    }
  },
};
