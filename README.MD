# Enterprise Playwright BDD Automation Framework

A robust, scalable, and maintainable end-to-end test automation framework built using **Playwright**, **TypeScript**, and **playwright-bdd**.

This framework follows a strict **5-Layer Enterprise Architecture** that enforces separation of concerns, improves maintainability, and promotes code reusability across large-scale automation projects.

---

# 🏗️ Architecture Design

Unlike the default Playwright structure that relies on the `tests/` folder, this framework adopts a modular enterprise architecture.

Each layer has a single responsibility, making the framework easier to scale, debug, and maintain.

## The 5-Layer Design Pattern

### 1️⃣ Features Layer (`features/`)

Contains pure Gherkin (`.feature`) files written in business-readable language using:

* Given
* When
* Then

Example:

```gherkin
Feature: User Registration

Scenario: Successful Registration
  Given user navigates to registration page
  When user enters valid registration details
  Then account should be created successfully
```

---

### 2️⃣ Page Layer (`src/Page/`)

Implements the **Page Object Model (POM)**.

Responsibilities:

* Store only locators
* Maintain page-specific web elements
* No actions
* No assertions
* No business logic

Example:

```ts
export class RegistrationPage {
  readonly firstName = this.page.locator('#FirstName');
  readonly lastName = this.page.locator('#LastName');
}
```

---

### 3️⃣ Action Layer (`src/Action/`)

Contains all business logic and browser interactions.

Responsibilities:

* Click operations
* Form filling
* Navigation
* Data retrieval
* Reusable workflows

Example:

```ts
await registrationPage.firstName.fill(data.firstName);
await registrationPage.lastName.fill(data.lastName);
```

---

### 4️⃣ Fixture Layer (`src/Fixture/`)

Handles Dependency Injection.

Responsibilities:

* Extend Playwright test fixtures
* Instantiate Action classes
* Share reusable objects across tests

Example:

```ts
export const test = base.extend({
  registrationAction: async ({ page }, use) => {
    await use(new RegistrationAction(page));
  },
});
```

---

### 5️⃣ Steps Layer (`src/steps/`)

Execution layer that connects Gherkin scenarios with automation code.

Responsibilities:

* Map Given / When / Then steps
* Consume injected Action classes
* Perform assertions using Playwright Expect API

Example:

```ts
Then('user should be registered successfully', async ({ registrationAction }) => {
  await expect(
    registrationAction.getSuccessMessage()
  ).resolves.toContain('completed');
});
```

---

# 📂 Directory Structure

```text
📦 PlaywrightBDD-Project
 ┣ 📂 features/
 ┃ ┗ 📜 registration.feature
 ┃
 ┣ 📂 src/
 ┃ ┣ 📂 Action/
 ┃ ┣ 📂 Fixture/
 ┃ ┣ 📂 Helper/
 ┃ ┣ 📂 Page/
 ┃ ┣ 📂 steps/
 ┃ ┗ 📂 Testdata/
 ┃
 ┣ 📜 .gitignore
 ┣ 📜 package.json
 ┗ 📜 playwright.config.ts
```

---

# 🚀 Getting Started

## Prerequisites

* Node.js (v16 or higher)
* Visual Studio Code (Recommended)
* Git

---

## Installation & Setup

### 1. Create Playwright Project

```bash
npm init playwright@latest
```

### 2. Install Playwright-BDD

```bash
npm install -D playwright-bdd
```

### 3. Remove Default Structure

Delete the auto-generated:

```text
tests/
```

directory.

---

### 4. Create Enterprise Folder Structure

#### Linux / Git Bash

```bash
mkdir -p features src/Testdata src/Page src/Action src/Helper src/Fixture src/steps
```

#### Windows CMD

```cmd
mkdir features src\Testdata src\Page src\Action src\Helper src\Fixture src\steps
```

---

# ⚙️ Playwright Configuration

Update `playwright.config.ts` as follows:

```ts
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: [
    'src/steps/**/*.ts',
    'src/Fixture/**/*.ts'
  ],
});

export default defineConfig({
  testDir,

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
```

---

# 💻 Workflow: Creating a New Test

Follow the sequence below when implementing a new automation scenario.

## Step 1: Define the Scenario

Create a feature file:

```text
features/registration.feature
```

---

## Step 2: Setup Test Data

Create:

```text
src/Testdata/registration-data.json
```

Store test payloads and reusable data.

---

## Step 3: Capture Page Locators

Create:

```text
src/Page/registration.page.ts
```

Store only page locators.

---

## Step 4: Build Business Logic

Create:

```text
src/Action/registration.action.ts
```

Implement reusable browser interactions.

---

## Step 5: Inject Dependencies

Update:

```text
src/Fixture/test.fixture.ts
```

Register and expose Action classes.

---

## Step 6: Write Steps & Assertions

Create:

```text
src/steps/registration.steps.ts
```

Map Gherkin steps to TypeScript code and validate results using Playwright assertions.

---

# ⚙️ Execution Flow

Add the following scripts to `package.json`.

```json
{
  "scripts": {
    "test": "npx bddgen && npx playwright test",
    "report": "npx playwright show-report"
  }
}
```

---

# 🔄 How the Framework Runs

When executing:

```bash
npm run test
```

the framework performs a two-stage execution process.

## Phase 1: Compilation

```bash
npx bddgen
```

The BDD engine:

* Reads feature files
* Parses Gherkin syntax
* Matches step definitions
* Generates Playwright native specs

Generated files are stored inside:

```text
.features-gen/
```

---

## Phase 2: Execution

```bash
npx playwright test
```

Playwright executes the generated specifications using:

- Fixtures
- Actions
- Page Objects
- Step Definitions

---

### Alternative Execution Methods

You can execute the framework using either of the following approaches.

#### Option 1: Using NPM Script

Before using the command below, make sure the following script is added inside the `scripts` section of your `package.json` file:

```json
{
  "scripts": {
    "test": "npx bddgen && npx playwright test"
  }
}
```

Then execute:

```bash
npm run test
```

#### Option 2: Direct Command Execution

If you do not want to configure any script in `package.json`, you can directly run:

```bash
npx bddgen && npx playwright test
```

This command performs the complete execution flow without requiring any additional configuration.

Both approaches perform the same two-step process:

1. Generate Playwright test files from Gherkin feature files using `bddgen`.
2. Execute the generated Playwright tests using the Playwright test runner.

The only difference is that `npm run test` uses a reusable shortcut defined in `package.json`, whereas the direct command can be executed immediately from the terminal without modifying the project configuration.

# 📌 Important Note

Always add the generated folder to `.gitignore`.

```gitignore
.features-gen/
node_modules/
playwright-report/
test-results/
```

The `.features-gen/` directory is temporary and regenerated on every execution.

---

# 📊 Reporting

Generate and open the HTML execution report using:

```bash
npm run report
```

The Playwright HTML Report provides:

* Execution summary
* Step-level details
* Screenshots
* Videos
* Traces
* Failure diagnostics

---

# 🎯 Key Benefits

* Enterprise-grade architecture
* Strict separation of concerns
* Highly scalable design
* Reusable business logic
* Data-driven testing support
* Easy maintenance
* Dependency Injection support
* Native Playwright reporting
* BDD-friendly collaboration with Business Analysts and QA Engineers

---

## Technology Stack

* Playwright
* Playwright-BDD
* TypeScript
* Gherkin
* Page Object Model (POM)
* Dependency Injection
* JSON Test Data
* Playwright HTML Reports

```
```
