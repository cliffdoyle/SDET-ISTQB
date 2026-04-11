import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PracticePage extends BasePage {
    // Basic Form Elements
    public readonly nameInput: Locator;
    public readonly emailInput: Locator;
    public readonly phoneInput: Locator;
    public readonly addressInput: Locator;
    
    public readonly genderMaleRadio: Locator;
    public readonly genderFemaleRadio: Locator;
    
    public readonly daysCheckboxes: Locator; // Has multiple elements
    public readonly countryDropdown: Locator;
    public readonly colorsDropdown: Locator;
    public readonly datePicker1: Locator;

    // Buttons & Alerts
    public readonly alertBtn: Locator;
    public readonly confirmBtn: Locator;
    public readonly promptBtn: Locator;
    public readonly newBrowserWindowBtn: Locator;

    // Mouse & Advanced Interactions
    public readonly dragSource: Locator;
    public readonly dropTarget: Locator;
    public readonly dblClickBtn: Locator;
    public readonly field1: Locator;
    public readonly field2: Locator;

    // Slider
    public readonly slider: Locator;

    // Web Tables
    public readonly staticTable: Locator;
    public readonly paginationTable: Locator;

    constructor(page: Page) {
        super(page);
        
        // Locators (abstracting CSS from tests)
        this.nameInput = page.locator('#name');
        this.emailInput = page.locator('#email');
        this.phoneInput = page.locator('#phone');
        this.addressInput = page.locator('#textarea');
        
        this.genderMaleRadio = page.locator('#male');
        this.genderFemaleRadio = page.locator('#female');
        
        // Match day checkboxes
        this.daysCheckboxes = page.locator('.form-check-input[type="checkbox"]');
        
        this.countryDropdown = page.locator('#country');
        this.colorsDropdown = page.locator('#colors');
        this.datePicker1 = page.locator('#datepicker');

        this.alertBtn = page.locator('button[onclick="myFunctionAlert()"]');
        this.confirmBtn = page.locator('button[onclick="myFunctionConfirm()"]');
        this.promptBtn = page.locator('button[onclick="myFunctionPrompt()"]');
        this.newBrowserWindowBtn = page.locator('button[onclick="myFunction()"]');

        this.dragSource = page.locator('#draggable');
        this.dropTarget = page.locator('#droppable');

        this.dblClickBtn = page.locator('button[ondblclick="myFunction1()"]');
        this.field1 = page.locator('#field1');
        this.field2 = page.locator('#field2');

        this.slider = page.locator('#slider-range span').first(); // Slider handle typically exists inside the range in jQuery UI
        
        this.staticTable = page.locator('table[name="BookTable"]');
        this.paginationTable = page.locator('#productTable');
    }

    async navigateToPracticePage() {
        await this.navigate('/');
    }

    // --- Action Methods (Strict Encapsulation) --- //
    
    async fillBasicForm(data: { name: string, email: string, phone: string, address: string }) {
        await this.nameInput.fill(data.name);
        await this.emailInput.fill(data.email);
        await this.phoneInput.fill(data.phone);
        await this.addressInput.fill(data.address);
    }

    async selectGender(gender: 'male' | 'female') {
        if (gender === 'male') {
            await this.genderMaleRadio.check();
        } else {
            await this.genderFemaleRadio.check();
        }
    }

    async selectDays(days: string[]) {
        const count = await this.daysCheckboxes.count();
        for (let i = 0; i < count; i++) {
            const checkbox = this.daysCheckboxes.nth(i);
            const value = await checkbox.getAttribute('value');
            if (value && days.includes(value)) {
                await checkbox.check();
            }
        }
    }

    async selectCountry(country: string) {
        // Use value matching instead of label which guarantees robustness against case-insensitive text labels
        await this.countryDropdown.selectOption({ value: country.toLowerCase() });
    }

    async selectColors(colors: string[]) {
        // Multi-select
        await this.colorsDropdown.selectOption(colors.map(color => ({ label: color })));
    }

    async verifyFormInputs(expected: { name: string, email: string }) {
        await expect(this.nameInput).toHaveValue(expected.name);
        await expect(this.emailInput).toHaveValue(expected.email);
    }

    // --- Complex Interactions --- 

    async dragAndDrop() {
        await this.dragSource.dragTo(this.dropTarget);
    }

    async performDoubleClick() {
        await this.dblClickBtn.dblclick();
    }

    async verifyDoubleClickSuccess() {
        const f1Value = await this.field1.inputValue();
        await expect(this.field2).toHaveValue(f1Value);
    }

    async moveSlider(targetOffset: number = 50) {
        // Move slider right by targetOffset pixels
        const sliderBoundingBox = await this.slider.boundingBox();
        if (sliderBoundingBox) {
            await this.page.mouse.move(sliderBoundingBox.x + sliderBoundingBox.width / 2, sliderBoundingBox.y + sliderBoundingBox.height / 2);
            await this.page.mouse.down();
            await this.page.mouse.move(sliderBoundingBox.x + targetOffset, sliderBoundingBox.y + sliderBoundingBox.height / 2);
            await this.page.mouse.up();
        }
    }

    async triggerAlertAndVerify(expectedMessage: string) {
        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toBe(expectedMessage);
            await dialog.accept();
        });
        await this.alertBtn.click();
    }

    async triggerConfirmAndAccept() {
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });
        await this.confirmBtn.click();
    }

    async openNewBrowserWindow(): Promise<Page> {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.newBrowserWindowBtn.click()
        ]);
        await newPage.waitForLoadState();
        return newPage;
    }

    async getTableData(tableLocator: Locator) {
        const rows = tableLocator.locator('tr');
        const count = await rows.count();
        const data = [];
        for (let i = 1; i < count; i++) { // Skip header
            const cells = rows.nth(i).locator('td, th');
            const cellCount = await cells.count();
            const rowData = [];
            for (let j = 0; j < cellCount; j++) {
                rowData.push(await cells.nth(j).innerText());
            }
            data.push(rowData);
        }
        return data;
    }
}
