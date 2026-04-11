import { test, expect } from '@playwright/test';
import { PracticePage } from '../pages/PracticePage';

test.describe('Web Tables Interactions', () => {
    let practicePage: PracticePage;

    test.beforeEach(async ({ page }) => {
        practicePage = new PracticePage(page);
        await practicePage.navigateToPracticePage();
    });

    test('should validate static web table content strictly via POM', async () => {
        const tableData = await practicePage.getTableData(practicePage.staticTable);
        const hasSelenium = tableData.some(row => row.some(cell => cell.includes('Selenium')));
        expect(hasSelenium).toBeTruthy();
    });

    test('should validate pagination web table contents', async () => {
        const paginationData = await practicePage.getTableData(practicePage.paginationTable);
        expect(paginationData.length).toBeGreaterThan(0);
        const hasSmartphone = paginationData.some(row => row.some(cell => cell.includes('Smartphone')));
        expect(hasSmartphone).toBeTruthy();
    });
});
