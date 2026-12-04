export const dogPresenter = {
  format(result) {
    if (result.ok) return '🐶 Вот случайное фото собаки!';

    if (result.error === 'PHOTO_SEND_FAILED') {
      return '⚠️ Не получилось отправить фото, попробуй ещё раз.';
    }

    return '⚠️ Сервис с фото собак сейчас недоступен, попробуй позже.';
  },
};
