import { test, expect } from '@playwright/test';
import { PracticePage } from '../pages/PracticePage';

test.describe('Complex Mouse and Alert Interactions', () => {
    let practicePage: PracticePage;

    test.beforeEach(async ({ page }) => {
        practicePage = new PracticePage(page);
        await practicePage.navigateToPracticePage();
    });

    test('should validate Double Click and text copy via POM', async () => {
        await practicePage.performDoubleClick();
        await practicePage.verifyDoubleClickSuccess();
    });

    test('should validate Drag and Drop functionality', async () => {
        await practicePage.dragAndDrop();
        await expect(practicePage.dropTarget).toHaveText('Dropped!');
    });

    test('should validate JS Alerts handling strictly within POM', async () => {
        await practicePage.triggerAlertAndVerify('I am an alert box!');
    });

    test('should validate JS Confirm handling strictly within POM', async () => {
        await practicePage.triggerConfirmAndAccept();
    });
});
