const { chromium } = require('playwright-core');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');
    const sliderHTML = await page.$eval('#slider-range', el => el.innerHTML).catch(e => e.message);
    console.log("Slider contents:", sliderHTML);
    const sliderAmount = await page.$eval('#amount', el => el.value).catch(e => e.message);
    console.log("Slider amount:", sliderAmount);
    await browser.close();
})();
