const { chromium } = require('playwright');

(async () => {
  // Launch Chromium browser. Set headless: false so you can watch the automation.
  const browser = await chromium.launch({
    headless: false,
    slowMo: 500 // Adds a small delay between actions for easier viewing
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // 1. Navigate to the staging application
    console.log('Navigating to TrustGrid NCC staging...');
    await page.goto('https://ncc.staging.trustgrid.com');

    // 2. Click the initial Login button
    console.log('Clicking the initial "Login" button...');
    await page.click('button');

    // 3. Fill in the Username or Email
    console.log('Entering username...');
    await page.waitForSelector('input[name="username"]');
    await page.fill('input[name="username"]', 'Akshay');

    // 4. Click the Login submit button to proceed to the next stage
    console.log('Submitting username...');
    await page.click('input[type="submit"], button');

    // 5. Click "Click Here" link for no passkey setup option
    console.log('Clicking "Click Here" for alternative options...');
    await page.waitForSelector('a:has-text("Click Here")');
    await page.click('a:has-text("Click Here")');

    // 6. Select "Use Password" method
    console.log('Clicking "Use Password"...');
    await page.waitForSelector('button:has-text("Use Password")');
    await page.click('button:has-text("Use Password")');

    // 7. Enter password
    console.log('Entering password...');
    await page.waitForSelector('input[name="password"]');
    await page.fill('input[name="password"]', 'Akshay');

    // 8. Submit password login
    console.log('Submitting password login...');
    await page.click('input[name="login"]');

    // 9. Wait for home page navigation and verify successful login
    console.log('Waiting for redirection to home page...');
    await page.waitForURL('https://ncc.staging.trustgrid.com/home', { timeout: 15000 });

    console.log('Taking verification screenshot...');
    await page.screenshot({ path: 'login_success.png' });
    console.log('Successfully logged in! Saved verification screenshot to login_success.png');

  } catch (error) {
    console.error('An error occurred during the login flow automation:', error);
  } finally {
    // Hold the browser open for 5 seconds before closing
    await new Promise(resolve => setTimeout(resolve, 5000));
    await browser.close();
  }
})();
