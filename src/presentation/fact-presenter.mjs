export const factPresenter = {
  format(result) {
    return result.ok ? result.data.text : '⚠️ Сервис фактов сейчас недоступен, попробуй позже.';
  },
};
