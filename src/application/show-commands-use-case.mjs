export const showCommandsUseCase = {
  commands: [
    { name: '/start', args: '', description: 'показать приветствие' },
    { name: '/convert', args: '<сумма> <из> <в>', description: 'конвертировать валюту', example: '/convert 10 USD EUR' },
    { name: '/weather', args: '<город>', description: 'узнать текущую погоду', example: '/weather Istanbul' },
    { name: '/joke', args: '[категория]', description: 'получить шутку в безопасном режиме' },
    { name: '/dog', args: '', description: 'получить случайное фото собаки' },
    { name: '/help', args: '', description: 'показать эту справку' },
  ],

  execute() {
    return {
      ok: true,
      data: showCommandsUseCase.commands,
    };
  },
};
