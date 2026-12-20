# Sycamore Automation Framework

A TypeScript-based end-to-end test framework demonstrating UI and API automation with Playwright. It uses Page Objects, reusable fixtures, environment-aware configuration and failure diagnostics.

## What it covers

- **UI automation:** Page Object Model for the Sauce Demo login flow.
- **API automation:** typed API wrappers, authenticated request contexts and reusable response assertions.
- **Fixtures:** shared Playwright fixtures for page objects and API clients.
- **Environments:** separate development and QA configuration selected through `ENV`.
- **Diagnostics:** HTML report, screenshots, video and traces on failure.
- **Interactive example:** a separate, opt-in Selenium downloads-page exercise that prompts for a language in a terminal.

## Requirements

- Node.js 18 or newer
- npm
- Playwright Chromium browser

Install locked dependencies and the browser:

```bash
npm ci
npx playwright install chromium
```

## Run the automated suite

```bash
npm test
```

Run specific suites:

```bash
npm run test:ui-tests
npm run test:api-tests
ENV=qa npm test
ENV=dev npm test
```

Interactive tools:

```bash
npm run test:ui       # Playwright UI mode
npm run test:debug    # Playwright Inspector
npm run report        # Open the latest HTML report
```

The default suite is intended for unattended execution. The terminal-driven Selenium downloads exercise is deliberately kept outside the normal test match so it does not block CI or parallel runs.

## Interactive Selenium downloads exercise

This is a manual browser exercise, not a CI test. It opens the Selenium downloads page, asks for one supported language in the terminal, validates the input and clicks the matching download link.

```bash
npx playwright test --test-match "**/selenium-downloads.manual.ts" --headed
```

Run it from a normal interactive terminal with a TTY. Supported values: `Ruby`, `Python`, `.NET/C#` and `JavaScript`.

## Framework structure

```text
api/                 API clients, auth context and response models
fixtures/            Shared Playwright fixtures
pages/               Page Object Model classes
tests/api/           API test specifications
tests/ui/            Browser test specifications
tests/manual/        Opt-in interactive browser exercises
testdata/            Test data
utils/               Environment configuration and helpers
playwright.config.ts Playwright runner, browser and reporting configuration
```

## Example: UI test

```ts
import { test, expect } from '../../fixtures/testFixtures';

test('user can log in', async ({ loginPage, page }) => {
  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});
```

## Example: API test

```ts
import { test, expect } from '../../fixtures/testFixtures';
import { expectStatus, expectSuccessfulResponse } from '../../utils/api/apiAssertions';

test('fetch users successfully', async ({ userApi }) => {
  const response = await userApi.getUsers();

  await expectSuccessfulResponse(response);
  await expectStatus(response, 200);

  const users = await response.json();
  expect(Array.isArray(users)).toBeTruthy();
});
```

## Configuration

The framework reads environment-specific values from `config/.env.dev` and `config/.env.qa`. Keep real credentials out of Git. Add local values to the ignored environment files; use placeholders in documentation and examples.

Expected configuration keys include:

```dotenv
BASE_URL=https://www.saucedemo.com
API_BASE_URL=https://jsonplaceholder.typicode.com
AUTH_USERNAME=your-test-user
AUTH_PASSWORD=your-test-password
```

Select an environment with `ENV=dev` or `ENV=qa`. The default is defined in the configuration helper.

## Reporting and debugging

Playwright writes generated output to:

- `playwright-report/` — HTML report
- `test-results/` — test artifacts, traces, screenshots and videos

These directories and `node_modules/` are excluded from version control. To inspect a trace:

```bash
npx playwright show-trace path/to/trace.zip
```

## Engineering notes

- Keep UI selectors and page interactions in Page Objects.
- Keep endpoint operations in API client classes.
- Use fixtures to isolate test setup and avoid shared mutable state.
- Assert response status and meaningful response data, not only that a request completed.
- Keep environment-specific credentials out of source control.
- Prefer deterministic, non-interactive tests in the default suite.

## License

ISC
