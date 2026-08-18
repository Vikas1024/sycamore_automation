import { test, expect } from '../../fixtures/testFixtures';

test('valid user should be able to login', async ({ loginPage, page }) => {
  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});