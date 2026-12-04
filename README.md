# it-incubator-01-homework-tg-bot

## Configuration

Use Node.js 20.12 or newer. Copy `.env.example` to `.env.local`, set both API credentials and the publicly reachable HTTPS address of the bot in `PUBLIC_BASE_URL`, and run `npm start`. System environment variables take precedence over `.env.local`, followed by `.env`. Startup fails if any required value is missing or blank.

## Architecture

The backend is organized into presentation, application, and adapter modules. Each module exposes one main object literal and imports the objects it uses directly. The project does not use application classes, factories, or dependency injection. As a result, application use cases depend directly on their API adapters.

- `src/presentation` contains the Hono app, HTTP routes, Telegram update handling, and presenters that format command results.
- `src/application` contains bot commands and use cases that return structured results. It does not depend on Hono, but use cases import the corresponding API adapters directly.
- `src/adapters` contains integrations with Telegram and other external services.
- `src/index.mjs` starts the server and registers the Telegram webhook; application objects call adapter objects directly.

## Bot commands

- `GET /start` returns the greeting.
- `GET /convert?amount=10&from=USD&to=EUR` converts currencies using Frankfurter reference rates.
- `GET /weather?city=Istanbul` returns current weather from WeatherAPI.com.
- `GET /joke` fetches a safe-mode joke from JokeAPI through the application layer and returns it as JSON.
- `GET /joke?category=Programming` requests a joke by category. Supported categories are `Any`, `Programming`, `Misc`, `Dark`, `Pun`, `Spooky`, and `Christmas`.
- `GET /dog` returns a random dog image URL from Dog CEO.
- In Telegram, use `/convert 10 USD EUR` to convert currencies, `/weather Istanbul` for current weather, `/joke` and `/joke Programming` for jokes, or `/dog` to receive a random dog photo. `/help` lists the supported bot commands.
- Telegram sends updates to `POST /telegram/webhook`. At startup the app resolves `/telegram/webhook` against `PUBLIC_BASE_URL` and registers the resulting URL with Telegram. The endpoint verifies Telegram's secret header. Unknown commands and ordinary text receive a prompt to use `/help`.

### Joke command examples

The screenshot below shows the bot responses to `/joke` and `/joke` with a category.

![Telegram bot responses to /joke and a categorized /joke command](docs/telegram-joke-examples.png)

The HTTP routes expose command responses as JSON, while Telegram messages arrive through the webhook endpoint. Weather, currency, joke, and dog use cases call their respective external API clients directly.

JokeAPI was selected because its public v2 API provides categorized jokes, supports single-part and setup/delivery formats, and offers safe mode without requiring an API key.

## C4 architecture diagrams

| Level | Diagram | PlantUML source |
| --- | --- | --- |
| Context | [Telegram bot and external systems](docs/c4/01-context.svg) | [01-context.puml](docs/c4/01-context.puml) |
| Container | [Node.js/Hono backend](docs/c4/02-container.svg) | [02-container.puml](docs/c4/02-container.puml) |
| Component | [Backend modules and their dependencies](docs/c4/03-component.svg) | [03-component.puml](docs/c4/03-component.puml) |
