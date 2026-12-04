export const commandsPresenter = {
  format(result) {
    const lines = result.data.map(({ name, args, description, example }) => {
      const signature = args ? `${name} ${args}` : name;
      const examplePart = example ? `, например ${example}` : '';

      return `${signature} - ${description}${examplePart}`;
    });

    return `Рад буду помочь, выбери команду:\n${lines.join('\n')}`;
  },
};
