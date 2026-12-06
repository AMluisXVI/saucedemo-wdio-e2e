# SauceDemo E2E tests (WebdriverIO + Cucumber)

End-to-end tests for [saucedemo.com](https://www.saucedemo.com/) written with **WebdriverIO**, **Cucumber (BDD)**, the **Page Object Model** and **CSS selectors**. The tests run on **Chrome and Edge in parallel** (Firefox is also supported) and produce an **Allure** report.

## Test cases

| Use case | Feature file | What it checks |
|---|---|---|
| UC-1 Checkout flow | `features/checkout.feature` | Logs in as `standard_user`, adds a product to the cart (the product name is a parameter in the `Examples` table), checks that the product is in the cart, fills in the checkout form (First Name, Last Name, Zip), checks that the product is in the order summary, finishes the order and checks the message **"Thank you for your order!"** |
| UC-2 Data-driven login | `features/login.feature` | One `Scenario Outline` whose `Examples` table is the data provider: `standard_user` must reach the Products page, `locked_out_user` must see *"Epic sadface: Sorry, this user has been locked out."* |

To test another product or user, add a row to the `Examples` table. No code change is needed.

## Project structure

```
features/
  checkout.feature            UC-1 (Given / When / Then)
  login.feature               UC-2 (Scenario Outline + Examples = data provider)
  step-definitions/           step code; it only calls page objects and makes assertions
pages/                        Page Objects: CSS locators + page actions
  login.page.js  inventory.page.js  cart.page.js  checkout.page.js
support/logger.js             shared logger (@wdio/logger)
wdio.conf.js                  browsers, parallel run, reporters, hooks
```

## Patterns

- **Page Object Model**: each page (`pages/*.page.js`) holds its CSS locators as getters and its user actions as methods. Steps never use selectors directly, so a UI change only needs a fix in one page object.
- **Singleton page objects**: each file exports one shared instance (`export default new LoginPage()`), so every step uses the same object.
- **BDD (Given / When / Then)**: the `.feature` files describe behaviour in plain language, and step definitions connect that language to the page objects.
- **Data-driven tests**: `Scenario Outline` + `Examples` work as the data provider for users and products.

## Design notes

- **Locators** are CSS selectors on the site's stable `data-test` attributes (for example `[data-test="username"]`). The product is found by its visible name, so any product name works.
- **Assertions** use the WebdriverIO `expect` API, which waits and retries before failing. A product name that doesn't exist fails with a clear message: `Product "X" not found on the inventory page`.
- **Screenshots** are taken when a step fails and are attached to the Allure report.
- **Isolation**: after each scenario the cookies (login) and `localStorage` (cart) are cleared, so every scenario starts logged out with an empty cart.
- **Logging**: page actions are logged with `@wdio/logger` (`INFO saucedemo: ...`).

## Requirements

- Node.js 22 LTS (22.23.4+) or 24 LTS (24.22.1+), as required by WebdriverIO 10; odd versions such as Node 23 are not supported. Tested with Node 22.23.4.
- Google Chrome and Microsoft Edge installed (Mozilla Firefox only for the Firefox runs). WebdriverIO downloads the matching drivers by itself.
- Java 8 or later, only needed to generate the Allure report

## Install

```bash
npm install
```

## Run the tests

Chrome and Edge in parallel (the required browsers):

```bash
npm test
```

Chrome, Edge and Firefox in parallel:

```bash
npm run test:all
```

A single browser:

```bash
npm run test:chrome
```

```bash
npm run test:edge
```

```bash
npm run test:firefox
```

These scripts work on Windows, macOS and Linux.

Any other set of browsers: set `BROWSER` to a comma-separated list of `chrome`, `edge`, `firefox` (works on every OS):

```bash
npx cross-env BROWSER=chrome,firefox wdio run ./wdio.conf.js
```

## Allure report

Each test run writes its results to `allure-results/` and removes the results of earlier runs. To build the HTML report and open it in the browser:

```bash
npm run report
```

The report is saved in `allure-report/`. It lists every Given/When/Then step for each browser, with screenshots for failed steps.
