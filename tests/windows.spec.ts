import { test, expect } from '@playwright/test';
import { PracticePage } from '../pages/PracticePage';

test.describe('Multiple Windows and Popups Interactions', () => {
    let practicePage: PracticePage;

    test.beforeEach(async ({ page }) => {
        practicePage = new PracticePage(page);
        await practicePage.navigateToPracticePage();
    });

    test('should handle popup windows and ensure execution context shifts properly', async () => {
        const newPage = await practicePage.openNewBrowserWindow();
        const url = newPage.url();
        expect(url).not.toBe(practicePage['page'].url());
        await newPage.close();
    });
});
