import { test, expect } from '@playwright/test';
import { PracticePage } from '../pages/PracticePage';

test.describe('Web Tables Interactions', () => {
    let practicePage: PracticePage;

    test.beforeEach(async ({ page }) => {
        practicePage = new PracticePage(page);
        await practicePage.navigateToPracticePage();
    });

    test('should validate static web table content strictly via POM', async () => {
        // We use the POM to extract table data and evaluate it in test
        const tableData = await practicePage.getTableData(practicePage.staticTable);

        // Assert that the header or first row contains an expected string
        // Example: The table in Practice Page contains "Learn Selenium"
        const hasSelenium = tableData.some(row => row.some(cell => cell.includes('Selenium')));
        expect(hasSelenium).toBeTruthy();
    });

    test('should validate pagination web table contents', async () => {
        // Using POM abstraction
        const paginationData = await practicePage.getTableData(practicePage.paginationTable);

        // Ensure pagination table has items
        expect(paginationData.length).toBeGreaterThan(0);
        
        // Assert some known product exists (e.g. "Smartphone")
        const hasSmartphone = paginationData.some(row => row.some(cell => cell.includes('Smartphone')));
        expect(hasSmartphone).toBeTruthy();
    });
});
