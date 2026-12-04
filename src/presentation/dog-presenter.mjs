export const dogPresenter = {
  format(result) {
    if (!result.ok) {
      return '⚠️ Не удалось получить фото собаки. Попробуйте позже.';
    }

    return '🐶 Вот случайное фото собаки!';
  },
};
