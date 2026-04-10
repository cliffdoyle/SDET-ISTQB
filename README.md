# SQA Festival Automation Challenge Framework

## Strategy & Impact

This framework is built deliberately to win the SQA Festival Automation Contest by adhering precisely to **Strict Encapsulation Principles (Page Object Model)** and integrating seamlessly with **CI/CD pipelines**. The fundamental belief executing this architecture is that **tests tell the what, while the POM handles the how.**

### Key Design Highlights:
1. **100% strict Page Object Model**: Test specs (`tests/*.spec.ts`) contain **ZERO** Playwright Locators or page interactions. They *only* instantiate Page Object classes and invoke their action/validation wrapper methods.
2. **Comprehensive Isolation**: Complex behaviors like drag-and-drop, sliders, tabs/popups, and alerts are completely confined into `PracticePage.ts`. Test engineers only need to `await practicePage.dragAndDrop()`.
3. **Robust Data Handling**: An engineered `EdgeCaseGenerator.ts` provides extreme bounds, special payloads, and SQLi attempts, proving our ability to think beyond happy paths.
4. **CI/CD Integrated**: A fully realized GitHub Actions workflow (`.github/workflows/playwright.yml`) handles setup, test running, and HTML test report artifacts on every push/PR.

## Architecture Structure

- **`pages/BasePage.ts`**: The core page, abstracting universal Playwright primitives.
- **`pages/PracticePage.ts`**: The master class orchestrating all element selectors and action handlers for the application surface (`testautomationpractice.blogspot.com`).
- **`tests/gui-elements.spec.ts`**: Verifies dynamic UI state modifications and form submissions cleanly.
- **`tests/interactions.spec.ts`**: Asserts behaviors of drag-drop, double-click, and sliders.
- **`tests/tables.spec.ts`**: Showcases high-level evaluation of tabular web data using decoupled logic.
- **`tests/windows.spec.ts`**: Proves our capability of escaping simple iframes and DOM layers by interacting with popups via promises strictly within the POM.

## Automated Execution / CI-CD
The tests run naturally using `@playwright/test`:
```bash
npm ci
npx playwright install --with-deps
npx playwright test
```

## Award Submission Proof
This repository embodies impact, structure, and enterprise quality standard CI/CD integration, aimed strictly at securing the ISTQB Certification Voucher and the SQA Festival Merchandise.
