export const showCommandsUseCase = {
  commands: [
    { name: '/start', args: '', description: 'show a greeting' },
    { name: '/convert', args: '<amount> <from> <to>', description: 'convert currencies', example: '/convert 10 USD EUR' },
    { name: '/weather', args: '<city>', description: 'get current weather', example: '/weather Istanbul' },
    { name: '/joke', args: '[category]', description: 'get a safe joke' },
    { name: '/dog', args: '', description: 'get a random dog photo' },
    { name: '/help', args: '', description: 'show this help message' },
  ],

  execute() {
    return {
      ok: true,
      data: showCommandsUseCase.commands,
    };
  },
};