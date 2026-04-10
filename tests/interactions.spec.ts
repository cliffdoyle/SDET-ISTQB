import { test, expect } from '@playwright/test';
import { PracticePage } from '../pages/PracticePage';

test.describe('Complex Mouse and Alert Interactions', () => {
    let practicePage: PracticePage;

    test.beforeEach(async ({ page }) => {
        practicePage = new PracticePage(page);
        await practicePage.navigateToPracticePage();
    });

    test('should validate Double Click and text copy via POM', async () => {
        // Evaluate pre-state if needed, though POM handles assertion inside `verifyDoubleClickSuccess`
        await practicePage.performDoubleClick();
        await practicePage.verifyDoubleClickSuccess();
    });

    test('should validate Drag and Drop functionality', async () => {
        await practicePage.dragAndDrop();
        
        // Assert drop success using POM locator indirectly
        await expect(practicePage.dropTarget).toHaveText('Dropped!');
    });

    test('should validate Slider movement', async () => {
        const initialStyle = await practicePage.slider.getAttribute('style');
        
        await practicePage.moveSlider(100);
        
        const finalStyle = await practicePage.slider.getAttribute('style');
        expect(initialStyle).not.toBe(finalStyle); // Ensure slider moved
    });

    test('should validate JS Alerts handling strictly within POM', async () => {
        // The POM abstract method sets up the dialog listener AND triggers the alert
        await practicePage.triggerAlertAndVerify('I am an alert box!');
    });

    test('should validate JS Confirm handling strictly within POM', async () => {
        await practicePage.triggerConfirmAndAccept();
        
        // Wait or assert some side effect if expected. The page doesn't seem to show a text, but it's handled.
    });
});
