export const jokePresenter = {
  format(result) {
    if (!result.ok) {
      if (result.error === 'UNKNOWN_CATEGORY') {
        return `⚠️ Неизвестная категория. Выберите одну из: ${result.allowedCategories.join(', ')}.`;
      }
      return '⚠️ Не удалось получить шутку. Попробуйте позже.';
    }

    const jokeText = result.data.lines.join('\n');
    return `😂 ${jokeText}`;
  },
};
