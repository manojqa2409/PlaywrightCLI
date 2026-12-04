// spec: specs/saucedemo-login.md (scenario 1.3)
import { test, expect } from '../../src/fixtures/base';
import errors from '../data/errors.json';

/** @owner qa-team  @feature authentication */
test.describe('Login', () => {
  /**
   * @priority P1  @severity normal  @story saucedemo-login-1.3
   */
  test('empty-username-shows-error @regression @negative', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeEmpty();
    await expect(loginPage.passwordInput).toBeEmpty();

    // 1. Leave both fields empty and click the Login button
    await loginPage.loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(errors.usernameRequired);
    await expect(loginPage.usernameInput).toBeEmpty();
    await expect(loginPage.passwordInput).toBeEmpty();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(inventoryPage.title).toBeHidden();
  });
});
