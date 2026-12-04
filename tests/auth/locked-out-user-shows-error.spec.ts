// spec: specs/saucedemo-login.md (scenario 1.2)
import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';
import errors from '../data/errors.json';

/** @owner qa-team  @feature authentication */
test.describe('Login', () => {
  /**
   * @priority P1  @severity critical  @story saucedemo-login-1.2
   */
  test('locked-out-user-shows-error @regression @negative', async ({ page, loginPage, inventoryPage }) => {
    const { username, password } = users.locked;

    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();

    // 1. Type locked_out_user into the Username field
    await loginPage.usernameInput.fill(username);
    // 2. Type secret_sauce into the Password field
    await loginPage.passwordInput.fill(password);
    // 3. Click the Login button
    await loginPage.loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(errors.lockedOut);
    await expect(loginPage.loginButton).toBeVisible();
    await expect(inventoryPage.title).toBeHidden();
  });
});
