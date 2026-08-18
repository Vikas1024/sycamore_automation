# Sycamore Automation Framework

A comprehensive end-to-end automation testing framework built with **Playwright** and **TypeScript**. This framework includes UI testing, API testing, and fixtures for efficient test development.

## 📋 Features

- **UI Testing**: Page Object Model pattern for maintainable test code
- **API Testing**: Dedicated API abstraction layer with custom assertions
- **Fixtures**: Custom Playwright fixtures for LoginPage and UserApi
- **Multi-environment Support**: Dev and QA environments with separate config files
- **Comprehensive Reporting**: HTML reports with screenshots and video recordings on failure
- **TypeScript**: Full type safety and IntelliSense support

## 🏗️ Project Structure

```
├── api/                           # API abstraction layer
│   ├── UserApi.ts                # User API endpoints
│   ├── auth/
│   │   └── AuthApi.ts            # Authentication endpoints
│   ├── context/
│   │   └── AuthenticatedApiContext.ts  # API context management
│   └── models/
│       ├── AuthToken.ts          # Auth token model
│       └── User.ts               # User model
├── pages/                         # Page Object Model
│   └── LoginPage.ts              # Login page object
├── tests/                         # Test suites
│   ├── ui/
│   │   └── login.spec.ts         # UI login tests
│   └── api/
│       └── users.spec.ts         # API users tests
├── fixtures/                      # Custom Playwright fixtures
│   └── testFixtures.ts           # Test fixture definitions
├── utils/                         # Utility functions
│   ├── config.ts                 # Environment configuration
│   ├── logger.ts                 # Logging utility
│   └── api/
│       └── apiAssertions.ts      # Custom API assertions
├── config/                        # Environment files
│   ├── .env.dev                  # Development environment
│   └── .env.qa                   # QA environment
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
npm install
```

Dependencies will be installed automatically. Playwright browsers are included.

### Selenium Downloads Flow

This project includes a manual Selenium downloads interaction that opens the page, asks the user for the exact text to match, normalizes it, asks for confirmation, and then clicks the dynamic XPath-based link.

Example locator pattern:

```ts
//div/p[contains(text(),'${normalizedText}')]/following-sibling::p[1]/a
```

Run the flow in a normal terminal:

```bash
npx playwright test tests/ui/selenium-downloads.spec.ts --project=chromium --headed
```

Then:
1. type the exact text shown on the Selenium downloads page
2. confirm with `yes` or `no`
3. the script will only click the matched download link after confirmation

## 🧪 Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in UI Mode (Interactive)
```bash
npm run test:ui
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### Run Only UI Tests
```bash
npm run test:ui-tests
```

### Run Only API Tests
```bash
npm run test:api-tests
```

### Run Tests with Specific Environment
```bash
# Run with QA environment
npm run test:qa

# Run with Dev environment (default)
npm run test:dev
```

### View Test Report
```bash
npm run report
```

## ⚙️ Configuration

### Environment Variables

The framework uses environment files for configuration:

- **`.env.dev`** - Development environment configuration
- **`.env.qa`** - QA environment configuration

Required environment variables:

```
BASE_URL=https://www.saucedemo.com
API_BASE_URL=https://jsonplaceholder.typicode.com
AUTH_USERNAME=demo-user
AUTH_PASSWORD=demo-password
```

To run tests with a specific environment:
```bash
ENV=qa npm test
ENV=dev npm test
```

### Playwright Configuration

**Key Settings** (in `playwright.config.ts`):
- **Timeout**: 30 seconds per test
- **Expect Timeout**: 5 seconds for assertions
- **Parallel Execution**: Enabled by default
- **Retries**: 0 (dev) / 2 (CI)
- **Browser**: Chromium (Desktop)
- **Screenshots**: Captured on failure only
- **Videos**: Retained on failure only
- **Traces**: Retained on failure for debugging

## 📝 Writing Tests

### UI Test Example

```typescript
import { test, expect } from '../../fixtures/testFixtures';

test('user can login successfully', async ({ loginPage, page }) => {
  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');
  
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});
```

### API Test Example

```typescript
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

## 🔧 Available Fixtures

### `loginPage`
Page Object for the login page with methods:
- `navigate()` - Navigate to login page
- `login(username, password)` - Perform login

### `userApi`
API client for user endpoints with methods:
- `getUsers()` - Fetch all users
- `getUserById(id)` - Fetch user by ID
- `createUser(data)` - Create new user

### `authenticatedRequest`
API request context with authentication headers pre-configured.

## 📊 Reports

Test reports are automatically generated in the following locations:

- **HTML Report**: `playwright-report/`
- **Test Results**: `test-results/`
- **Videos/Screenshots**: Stored with test results on failure

View the latest report:
```bash
npm run report
```

## 🐛 Debugging

### Debug Mode
Run tests with the Playwright Inspector:
```bash
npm run test:debug
```

### View Traces
Test traces are automatically captured on failure. View them using:
```bash
plawright show-trace trace.zip
```

### Enable Logging
Set debug environment variable:
```bash
DEBUG=pw:api npm test
```

## 📦 Technologies

- **Playwright** - Cross-browser automation
- **TypeScript** - Type-safe test code
- **Node.js** - Runtime environment
- **dotenv** - Environment variable management

## 🤝 Contributing

1. Follow the Page Object Model pattern for UI tests
2. Use the API abstraction layer for API calls
3. Add custom fixtures in `fixtures/testFixtures.ts` for reusable components
4. Document test purpose with clear test names
5. Use TypeScript strict mode

## 📄 License

ISC
