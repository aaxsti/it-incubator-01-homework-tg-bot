export const startPresenter = {
  format({ data: { firstName, examples } }) {
    const greeting = firstName ? `👋 Привет, ${firstName}!` : '👋 Привет!';
    return `${greeting} Я умею конвертировать валюты, показывать погоду, шутить и присылать фото собак.\nПопробуй, например:\n${examples.join('\n')}`;
  },
};
