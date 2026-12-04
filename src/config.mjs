import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';

// Существующие переменные окружения имеют приоритет, затем следуют локальные настройки.
for (const filename of ['.env.local', '.env']) {
  try {
    loadEnvFile(fileURLToPath(new URL('../' + filename, import.meta.url)));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

export const config = {
  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN?.trim(),
  WEATHER_API_KEY: process.env.WEATHER_API_KEY?.trim(),
  PUBLIC_BASE_URL: process.env.PUBLIC_BASE_URL?.trim(),
  PORT: process.env.PORT?.trim(),
};

const required = ['TELEGRAM_BOT_TOKEN', 'PUBLIC_BASE_URL', 'PORT'];
const missing = required.filter((name) => !config[name]);
if (missing.length) {
  throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
}

