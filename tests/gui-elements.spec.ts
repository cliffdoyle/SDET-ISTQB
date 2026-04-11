import { test, expect } from '@playwright/test';
import { PracticePage } from '../pages/PracticePage';

test.describe('GUI Elements and Form Interactions', () => {
    let practicePage: PracticePage;

    test.beforeEach(async ({ page }) => {
        practicePage = new PracticePage(page);
        await practicePage.navigateToPracticePage();
    });

    test('should validate Form Filling completely within the Page Object Model', async () => {
        const formData = {
            name: 'John Doe',
            email: 'john.doe@test.com',
            phone: '1234567890',
            address: '123 Automation Lane, QA City'
        };

        await practicePage.fillBasicForm(formData);
        await practicePage.verifyFormInputs({ name: formData.name, email: formData.email });
    });

    test('should validate gender, days selection and dropdown selections via POM', async () => {
        await practicePage.selectGender('female');
        await practicePage.selectDays(['sunday', 'monday', 'friday']);
        // Dropdown values in the HTML are strictly lowercase based on the screenshot
        await practicePage.selectCountry('japan');
        await practicePage.selectColors(['red', 'green', 'blue']);
        
        const countryValue = await practicePage.countryDropdown.inputValue();
        expect(countryValue).toBe('japan');
    });
});
