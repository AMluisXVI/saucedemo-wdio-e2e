<div align="center">

<img src=".github/readme/header.svg" width="100%" alt="SauceDemo E2E tests (WebdriverIO + Cucumber)"/>

![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E?style=flat-square&logo=javascript&logoColor=F7DF1E&labelColor=000000) ![WebdriverIO](https://img.shields.io/badge/WebdriverIO-10-EA5906?style=flat-square&logo=webdriverio&logoColor=EA5906&labelColor=000000) ![Cucumber](https://img.shields.io/badge/Cucumber-BDD-23D96C?style=flat-square&logo=cucumber&logoColor=23D96C&labelColor=000000) ![Browsers](https://img.shields.io/badge/Chrome_+_Edge-parallel-58a6ff?style=flat-square&labelColor=000000) ![Allure](https://img.shields.io/badge/Allure-report-bd93f9?style=flat-square&labelColor=000000)

</div>

End-to-end tests for [saucedemo.com](https://www.saucedemo.com/) written with **WebdriverIO**, **Cucumber (BDD)**, the **Page Object Model** and **CSS selectors**. The tests run on **Chrome and Edge in parallel** (Firefox is also supported) and produce an **Allure** report.

**Highlights:** 4 Gherkin scenarios × 2 browsers = 8 runs · data-driven `Scenario Outline` + `Examples` · singleton page objects · auto-retrying `expect` assertions · screenshot on every failed step · clean cookies and `localStorage` between scenarios.

> There is also a **minimal version** of the same task, with Mocha instead of Cucumber: [saucedemo-wdio-e2e-junior](https://github.com/AMluisXVI/saucedemo-wdio-e2e-junior).

<a id="test-cases"></a>
<img src=".github/readme/s01.svg" width="100%" alt="Test cases"/>


| Use case | Feature file | What it checks |
|---|---|---|
| **UC-1** Checkout flow | `features/checkout.feature` | Logs in as `standard_user`, adds a product to the cart (the product name is a parameter in the `Examples` table), checks that the product is in the cart, fills in the checkout form (First Name, Last Name, Zip), checks that the product is in the order summary, finishes the order and checks the message **"Thank you for your order!"** |
| **UC-2** Data-driven login | `features/login.feature` | One `Scenario Outline` whose `Examples` table is the data provider: `standard_user` must reach the Products page, `locked_out_user` must see *"Epic sadface: Sorry, this user has been locked out."* |

To test another product or user, add a row to the `Examples` table. No code change is needed.

<a id="design"></a>
<img src=".github/readme/s02.svg" width="100%" alt="Design"/>


- **Page Object Model**: each page (`pages/*.page.js`) holds its CSS locators as getters and its user actions as methods. Steps never use selectors directly, so a UI change only needs a fix in one page object.
- **Singleton page objects**: each file exports one shared instance (`export default new LoginPage()`), so every step uses the same object.
- **BDD (Given / When / Then)**: the `.feature` files describe behaviour in plain language, and step definitions connect that language to the page objects.
- **Data-driven tests**: `Scenario Outline` + `Examples` work as the data provider for users and products.
- **Locators** are CSS selectors on the site's stable `data-test` attributes (for example `[data-test="username"]`). The product is found by its visible name, so any product name works.
- **Assertions** use the WebdriverIO `expect` API, which waits and retries before failing. A product name that doesn't exist fails with a clear message: `Product "X" not found on the inventory page`.
- **Screenshots** are taken when a step fails and are attached to the Allure report.
- **Isolation**: after each scenario the cookies (login) and `localStorage` (cart) are cleared, so every scenario starts logged out with an empty cart.
- **Logging**: page actions are logged with `@wdio/logger` (`INFO saucedemo: ...`).

<a id="project-structure"></a>
<img src=".github/readme/s03.svg" width="100%" alt="Project structure"/>


```
├── features/
│   ├── checkout.feature        # UC-1 (Given / When / Then)
│   ├── login.feature           # UC-2 (Scenario Outline + Examples = data provider)
│   └── step-definitions/       # step code: only calls page objects and makes assertions
├── pages/                      # Page Objects: CSS locators + page actions
│   ├── login.page.js
│   ├── inventory.page.js
│   ├── cart.page.js
│   └── checkout.page.js
├── support/logger.js           # shared logger (@wdio/logger)
└── wdio.conf.js                # browsers, parallel run, reporters, hooks
```

<a id="run-locally"></a>
<img src=".github/readme/s04.svg" width="100%" alt="Run locally"/>


**Requirements:**

- Node.js 22 LTS (22.23.4+) or 24 LTS (24.22.1+), as required by WebdriverIO 10; odd versions such as Node 23 are not supported. Tested with Node 22.23.4.
- Google Chrome and Microsoft Edge (Mozilla Firefox only for the Firefox runs). WebdriverIO downloads the matching drivers by itself.
- Java 8 or later, only to generate the Allure report.

```bash
npm install
npm test                 # Chrome + Edge in parallel (the required browsers)
npm run test:all         # Chrome + Edge + Firefox in parallel
npm run test:chrome      # a single browser (also test:edge, test:firefox)
```

These scripts work on Windows, macOS and Linux. For any other set of browsers, set `BROWSER` to a comma-separated list of `chrome`, `edge`, `firefox`:

```bash
npx cross-env BROWSER=chrome,firefox wdio run ./wdio.conf.js
```

<a id="allure-report"></a>
<img src=".github/readme/s05.svg" width="100%" alt="Allure report"/>


Each run writes its results to `allure-results/` and removes the results of earlier runs. To build the HTML report and open it in the browser:

```bash
npm run report
```

The report is saved in `allure-report/`. It lists every Given/When/Then step for each browser, with screenshots for failed steps.

<br>

<div align="center">

<a href="https://github.com/AMluisXVI"><img src="https://img.shields.io/badge/MORE_PROJECTS-000000?style=flat-square&logo=github&logoColor=e6edf3"/></a>
<a href="https://amluisxvi.github.io"><img src="https://img.shields.io/badge/PORTFOLIO-000000?style=flat-square&logo=googlechrome&logoColor=ffb86c"/></a>
<a href="https://www.linkedin.com/in/amluis16/"><img src="https://img.shields.io/badge/LINKEDIN-000000?style=flat-square&logo=linkedin&logoColor=58a6ff"/></a>

<br><br>
<img src=".github/readme/footer.svg" width="100%"/>

</div>
