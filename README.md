# Playwright TypeScript E2E Automation Portfolio

![Playwright Tests](https://github.com/veron-ds/demo-playwright/actions/workflows/playwright.yml/badge.svg)

A commercial-grade End-to-End (E2E) test automation framework built with **Playwright** and **TypeScript**, demonstrating Page Object Model (POM) architecture, environment-driven configuration, and automated CI/CD execution via GitHub Actions.

---

## Architecture & Design Patterns

* **Strict Page Object Model (`src/pages/`):** Refactored initial procedural scripts into typed Page Object Models that encapsulate element locators and user actions while keeping all `expect()` assertions isolated inside test specs.
* **Fail-Fast Environment Config (`src/config/env.ts`):** Validates required environment variables via `dotenv` before execution starts so misconfigured environments fail immediately with clear diagnostics.
* **Resilient Locator Strategy:** Uses `data-test` attributes via `getByTestId()` for SauceDemo and accessible ARIA roles (`getByRole`, `getByPlaceholder`) for dynamic enterprise UIs.
* **CI/CD Pipeline (`.github/workflows/playwright.yml`):** Automatically executes the headless test suite on every push and pull request to `main`.

---

## Project Structure

```text
demo-playwright/
├── .github/workflows/      # GitHub Actions CI pipeline
├── src/
│   ├── config/             # Environment variable loader and validation
│   ├── data/               # Typed test user and payload definitions
│   └── pages/              # Page Object Models (Login, Inventory, Cart, Checkout)
├── tests/
│   └── UI/                 # End-to-end test specifications
├── .env.example            # Template for local environment variables
├── playwright.config.ts    # Playwright test runner configuration
└── tsconfig.json           # TypeScript compiler and path alias settings
```

---

## Automated Test Coverage

### Phase 1 & 2: SauceDemo (Completed)
| Spec File | Flow Covered | Key Validations |
| :--- | :--- | :--- |
| `login.spec.ts` | Authentication | Valid standard user login redirect; locked-out user error alert |
| `addToCart.spec.ts` | Cart Management| Scoped product selection and cart badge count increment|
| `checkout.spec.ts` | E2E Purchase Flow | End-to-end cart-to-checkout form submission and order confirmation |
| `inventorySorting.spec.ts` | Catalog Sorting | Numeric ascending price sort (`lohi`) and alphabetical descending name sort (`za`) |

### Phase 3: OrangeHRM *(In Progress)*
* Admin session persistence via `storageState`
* Employee creation and dynamic table search in PIM

---

## Getting Started

### 1. Prerequisites
* Node.js (v18 or higher)
* npm

### 2. Installation
```bash
git clone https://github.com/veron-ds/demo-playwright.git
cd demo-playwright
npm install
npx playwright install
```

### 3. Environment Setup
Copy `.env.example` to `.env` and populate the variables:
```bash
cp .env.example .env
```

```env
UI_BASE_URL=[https://www.saucedemo.com](https://www.saucedemo.com)
STANDARD_USER=standard_user
LOCKED_USER=locked_out_user
SAUCE_PASSWORD=secret_sauce
```

### 4. Running Tests
```bash
# Run all tests headlessly
npx playwright test

# Run tests with interactive UI mode
npx playwright test --ui

# Open the last HTML execution report
npx playwright show-report
```
