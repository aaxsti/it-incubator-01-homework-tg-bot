export const dogPresenter = {
  format(result) {
    if (!result.ok) {
      return '⚠️ Sorry, I could not fetch a dog photo right now. Please try again later.';
    }

    return '🐶 Here is a random dog for you!';
  },
};
