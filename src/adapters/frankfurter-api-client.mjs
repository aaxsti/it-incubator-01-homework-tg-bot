export const frankfurterApiClient = {
  async fetchExchangeRate(from, to) {
    const url = `https://api.frankfurter.dev/v2/rate/${encodeURIComponent(from)}/${encodeURIComponent(to)}`;
    const response = await fetch(url);

    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error(`Frankfurter API returned ${response.status}`);
    }

    const raw = await response.json();
    if (!Number.isFinite(raw?.rate)) {
      throw new Error('Frankfurter API returned invalid rate format');
    }

    return { rate: raw.rate };
  },
};
