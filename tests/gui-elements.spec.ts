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

        // Strict Encapsulation: All element interactions happen via the POM methods
        await practicePage.fillBasicForm(formData);
        
        // Assertions can be part of POM to abstract Playwright expects, or here on specific values evaluated via POM properties
        await practicePage.verifyFormInputs({ name: formData.name, email: formData.email });
    });

    test('should validate gender, days selection and dropdown selections strictly via POM', async () => {
        await practicePage.selectGender('female');
        await practicePage.selectDays(['sunday', 'monday', 'friday']);
        await practicePage.selectCountry('Japan');
        await practicePage.selectColors(['Red', 'Green', 'Blue']);
        
        // Let POM evaluate current states conceptually
        const countryValue = await practicePage.countryDropdown.inputValue();
        expect(countryValue).toBe('japan'); // the internal value string is often lowercase even if label is capitalized
    });
});
