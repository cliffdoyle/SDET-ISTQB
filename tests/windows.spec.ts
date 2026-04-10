import { test, expect } from '@playwright/test';
import { PracticePage } from '../pages/PracticePage';

test.describe('Multiple Windows and Popups Interactions', () => {
    let practicePage: PracticePage;

    test.beforeEach(async ({ page }) => {
        practicePage = new PracticePage(page);
        await practicePage.navigateToPracticePage();
    });

    test('should handle popup windows and ensure execution context shifts properly', async () => {
        // POM method completely hides `Promise.all` and event waiting
        const newPage = await practicePage.openNewBrowserWindow();
        
        // Assert we are on the new page/site
        const url = newPage.url();
        expect(url).not.toBe(practicePage['page'].url());
        
        // Optionally wrap new page in another POM if it's part of the test flow
        await newPage.close();
    });
});
