# Playwright & TypeScript Test Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)

An end-to-end **UI & API Test Automation Framework** built with **Playwright** and **TypeScript**, structured around the **Page Object Model (POM)**, **Custom Fixtures**, reusable utility layers, and **GitHub Actions CI/CD**.

---

## Key Features

- **Layered Page Object Model (POM):** Clean separation between UI pages (`pages/Ui/`) and API services (`pages/Api/`).
- **Custom Playwright Fixtures:** Centralized page object instantiation and injection via `fixture/fixture.ts`.
- **Reusable Utility Layer:** Dedicated `Actions`, `Assertions`, and `ApiHelper` wrappers for consistent, maintainable test code.
- **Data-Driven Testing:** Externalized test credentials and payloads stored in `test-data/`.
- **Cross-Browser Execution:** Configured for Chromium, Firefox, and WebKit.
- **CI/CD & Reporting:** Automated test execution via GitHub Actions with downloadable Playwright HTML reports.

---

## Project Structure

```text
playwrightR3/
├── .github/
│   └── workflows/
│       └── playwright.yml        # GitHub Actions CI pipeline
├── fixture/
│   └── fixture.ts                # Custom Playwright test fixtures
├── pages/
│   ├── Api/
│   │   ├── BaseApi.ts            # Base API class with shared ApiHelper
│   │   └── ApiPage.ts            # RESTful API endpoint methods (CRUD)
│   └── Ui/
│       ├── BasePage.ts           # Base UI page with Actions & Assertions
│       ├── loginPage.ts          # Login page locators & flows
│       └── homePage.ts           # Home page interactive component flows
├── test-data/
│   └── login-test-data.json      # Valid & invalid login credentials
├── tests/
│   ├── actions.spec.ts           # End-to-end UI test scenarios
│   └── api.spec.ts               # REST API CRUD test suite
├── utility/
│   ├── Actions.ts                # Reusable UI interaction helpers
│   ├── Assertions.ts             # Reusable UI assertion helpers
│   └── Api.ts                    # Reusable HTTP request wrapper
├── playwright.config.ts          # Playwright configuration
└── package.json
```

---

## Test Coverage

### UI Automation (`tests/actions.spec.ts`)
- **Authentication:** Valid login flow and invalid login error message validation.
- **Form Controls:** Checkboxes (check/uncheck assertions) and radio button selection.
- **Dropdowns:** Single-select (by value, label, index), multi-select, and dependent country/city dropdowns.
- **Drag & Drop:** Interactive mouse drag-and-drop between containers.
- **File Upload:** Automated file chooser handling.
- **Browser Dialogs:** JavaScript simple alerts, confirmation dialogs, and prompt input validation.

### API Automation (`tests/api.spec.ts`)
Full CRUD lifecycle validation against `https://api.restful-api.dev/objects`:
- `POST` — Create an object and verify status code, payload fields, and response time.
- `GET` — Fetch created objects by ID and validate headers, status, and response data.
- `PUT` — Full object update and field verification.
- `PATCH` — Partial object update verification.
- `DELETE` — Delete object and validate confirmation message.

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (included with Node.js)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Mohamedramadan578/playwrightR3.git
   cd playwrightR3
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

---

## Running Tests

- **Run all tests:**
  ```bash
  npx playwright test
  ```

- **Run UI tests only:**
  ```bash
  npx playwright test tests/actions.spec.ts
  ```

- **Run API tests only:**
  ```bash
  npx playwright test tests/api.spec.ts
  ```

- **Run in headed mode (Chromium):**
  ```bash
  npx playwright test --project=chromium --headed
  ```

- **Open interactive Playwright UI Mode:**
  ```bash
  npx playwright test --ui
  ```

- **View the HTML test report:**
  ```bash
  npx playwright show-report
  ```

---

## CI/CD Pipeline

The repository includes a GitHub Actions workflow in `.github/workflows/playwright.yml` that automatically runs on every push and pull request to `main` / `master`:
1. Checks out the repository and sets up Node.js (LTS).
2. Installs dependencies (`npm ci`) and Playwright browsers.
3. Executes the Playwright test suite.
4. Uploads the generated `playwright-report/` as a build artifact (retained for 30 days).
