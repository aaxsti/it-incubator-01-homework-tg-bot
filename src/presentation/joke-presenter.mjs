export const jokePresenter = {
  format(result) {
    if (!result.ok) {
      if (result.error === 'UNKNOWN_CATEGORY') {
        return `⚠️ Unknown category. Choose one of: ${result.allowedCategories.join(', ')}.`;
      }
      return '⚠️ Sorry, I could not fetch a joke right now. Please try again later.';
    }

    const jokeText = result.data.lines.join('\n');
    return `😂 ${jokeText}`;
  },
};