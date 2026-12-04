// spec: specs/saucedemo-login.md (scenario 1.4)
import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';
import errors from '../data/errors.json';

/** @owner qa-team  @feature authentication */
test.describe('Login', () => {
  /**
   * @priority P1  @severity normal  @story saucedemo-login-1.4
   */
  test('empty-password-shows-error @regression @negative', async ({ page, loginPage, inventoryPage }) => {
    const { username } = users.standard;

    await loginPage.goto();

    // 1. Type standard_user into the Username field
    await loginPage.usernameInput.fill(username);
    await expect(loginPage.usernameInput).toHaveValue(username);

    // 2. Leave Password empty and click the Login button
    await loginPage.loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(errors.passwordRequired);
    await expect(loginPage.usernameInput).toHaveValue(username);
    await expect(loginPage.passwordInput).toBeEmpty();
    await expect(inventoryPage.title).toBeHidden();
  });
});
