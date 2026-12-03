export const dogPresenter = {
  format(result) {
    if (!result.ok) {
      return {
        message: '⚠️ Sorry, I could not fetch a dog photo right now. Please try again later.',
        isUserError: result.isUserError,
      };
    }

    return {
      photoUrl: result.data.photoUrl,
      caption: '🐶 Here is a random dog for you!',
      isUserError: false,
    };
  },
};
