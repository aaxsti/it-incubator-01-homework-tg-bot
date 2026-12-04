# Repository Guidelines

## Architecture Layers

| Layer | Location | Responsibilities | Allowed internal dependencies |
| --- | --- | --- | --- |
| Presentation | `src/presentation/` | Define Hono routes, handle Telegram updates, format command results, and deliver replies. | Presentation, application, and the Telegram API adapter for delivery |
| Application | `src/application/` | Dispatch bot commands, validate use-case inputs, and return structured results. | Application and the external API adapters needed by each use case. See the temporary presenter exception below. |
| Adapters | `src/adapters/` | Encapsulate calls to Telegram and external data providers. | Adapters and `src/config.mjs` |
| Bootstrap and configuration | `src/index.mjs`, `src/config.mjs` | Start the server, register the Telegram webhook, and load environment configuration. | The entry point may import presentation, adapters, and configuration. Configuration is independent of the other project modules. |

## Dependency Rules

- Keep Hono routes, HTTP responses, Telegram updates, and reply delivery in presentation. Use the Telegram API adapter for outbound Bot API calls.
- Keep command dispatch and use-case logic in application. Use cases return structured results for callers to format and may call the relevant external data adapters directly.
- Keep adapters independent of application and presentation. Adapters own provider-specific requests and response parsing.
- Keep the import graph acyclic, including imports covered by the temporary exception.

### Temporary Application-to-Presentation Exception

Until the presenter migration is complete, application modules may directly import a pure formatter from `src/presentation/*-presenter.mjs` when needed. The exception applies only to presenter modules that format the data they receive without side effects. These modules must remain independent of application, adapters, Hono routes, and Telegram handlers. Application must call adapters directly when it needs external data and leave HTTP and Telegram delivery to presentation.

## Presenter Naming

- Use a descriptive command or result name. Name the file `<name>-presenter.mjs` in kebab-case, and export a named object `<name>Presenter` in camelCase.
- Use `format(result)` when formatting a use-case result and `format()` for a static reply. For example, `weather-presenter.mjs` exports `weatherPresenter`, and `start-presenter.mjs` exports `startPresenter` for the static greeting.

## Planned Evolution

1. Keep use-case outputs structured and independent of HTTP and Telegram response formats.
2. Move any remaining application-side presenter calls to the presentation layer. Let the HTTP router and Telegram update handler call the application first, then invoke the presenter before sending the response.
3. Verify that no `src/application/` module imports `src/presentation/`. Remove the temporary exception once that boundary is in place.
