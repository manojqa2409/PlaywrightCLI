// spec: specs/saucedemo-login.md (scenario 1.5)
import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';
import errors from '../data/errors.json';

/** @owner qa-team  @feature authentication */
test.describe('Login', () => {
  /**
   * @priority P1  @severity normal  @story saucedemo-login-1.5
   */
  test('invalid-credentials-show-error @regression @negative', async ({ page, loginPage, inventoryPage }) => {
    const { username, password } = users.invalid;

    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();

    // 1-2. Type foo / bar into the Username and Password fields
    await loginPage.usernameInput.fill(username);
    await loginPage.passwordInput.fill(password);
    // 3. Click the Login button
    await loginPage.loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(errors.invalidCredentials);
    await expect(loginPage.loginButton).toBeVisible();
    await expect(inventoryPage.title).toBeHidden();
  });
});
