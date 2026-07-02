const {test, expect} = require('@playwright/test');

test('Browser Context Playwright test', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userName = page.locator('#username');
const password = page.locator('#password');
const signInBtn = page.locator('#signInBtn');  
const cardTitles = page.locator('.card-body a'); 

await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
await userName.type('rahulshetty');
await password.type('learning');
await signInBtn.click();
console.log(await page.locator("[style*='block']").textContent());
//expect(await page.locator('.alert-danger').textContent()).toContain('Incorrect');
await expect(page.locator("[style*='block']")).toContainText('Incorrect');

await userName.fill('');
await password.fill('');
await userName.type('rahulshettyacademy');
await password.type('Learning@830$3mK2');
await signInBtn.click();
//console.log(await cardTitles.first().textContent());
//console.log(await cardTitles.nth(1).textContent());
const AllTitles = await cardTitles.allTextContents();
console.log(AllTitles);
//expect(await page.locator("[style*='block']").textContent()).toContain('Successful');


});

test('UI Controls', async ({page})=>
{
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const userName = page.locator('#username');
const password = page.locator('#password');
const signInBtn = page.locator('#signInBtn');  
const documentsLink = page.locator("[href*='documents-request']");

await userName.type('rahulshettyacademy');
await password.type('Learning@830$3mK2');

const dropdown = page.locator('select.form-control');
await dropdown.selectOption('consult');

await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();

console.log(await page.locator(".radiotextsty").last().isChecked());
await expect(page.locator(".radiotextsty").last()).toBeChecked();
await page.locator("#terms").check();
await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck();
expect(await page.locator("#terms").isChecked()).toBeFalsy();
await expect(documentsLink).toHaveAttribute('class', 'blinkingText');

});

test.only('Child Window Handling', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userName = page.locator('#username');

await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const documentLink = page.locator("[href*='documents-request']");

const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   ])//new page is opened

const  text = await newPage.locator(".red").textContent();
const arrayText = text.split("@")
const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
    //page.pause();
});