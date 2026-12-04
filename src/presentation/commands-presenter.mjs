export const commandsPresenter = {
  emojiByCommand: {
    '/start': '👋',
    '/convert': '💱',
    '/weather': '🌤️',
    '/joke': '😂',
    '/dog': '🐶',
    '/help': 'ℹ️',
  },

  format(result) {
    const lines = result.data.map((cmd) => {
      const emoji = commandsPresenter.emojiByCommand[cmd.name] ?? '🔹';
      const signature = cmd.args ? `${cmd.name} ${cmd.args}` : cmd.name;
      const examplePart = cmd.example ? ` (например, ${cmd.example})` : '';

      return `${emoji} ${signature} — ${cmd.description}${examplePart}`;
    });

    return lines.join('\n');
  },
};
