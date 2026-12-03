export const jokePresenter = {
  format(result) {
    if (!result.ok) {
      if (result.error === 'UNKNOWN_CATEGORY') {
        return {
          message: `⚠️ Unknown category. Choose one of: ${result.allowedCategories.join(', ')}.`,
          isUserError: result.isUserError,
        };
      }
      return {
        message: '⚠️ Sorry, I could not fetch a joke right now. Please try again later.',
        isUserError: result.isUserError,
      };
    }

    const jokeText = result.data.lines.join('\n');
    return {
      message: `😂 ${jokeText}`,
      isUserError: false,
    };
  },
};