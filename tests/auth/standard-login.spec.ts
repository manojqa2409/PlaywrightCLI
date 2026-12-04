// spec: specs/saucedemo-login.md (scenario 1.1)
import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';

/** @owner qa-team  @feature authentication */
test.describe('Login', () => {
  /**
   * @priority P0  @severity critical  @story saucedemo-login-1.1
   */
  test('standard-user-login-success @smoke @critical', async ({ page, loginPage, inventoryPage }) => {
    const { username, password } = users.standard;

    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();

    // 1. Type standard_user into the Username field
    await loginPage.usernameInput.fill(username);
    await expect(loginPage.usernameInput).toHaveValue(username);

    // 2. Type secret_sauce into the Password field
    await loginPage.passwordInput.fill(password);
    await expect(loginPage.passwordInput).toHaveValue(password);

    // 3. Click the Login button
    await loginPage.loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
    await expect(inventoryPage.menuButton).toBeVisible();
    await expect(inventoryPage.cartLink).toBeVisible();
    await expect(loginPage.errorBanner).toBeHidden();
    await expect(loginPage.loginButton).toBeHidden();
  });
});
