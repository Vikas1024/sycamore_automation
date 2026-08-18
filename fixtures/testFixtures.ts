import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { UserApi } from '../api/UserApi';
import { AuthenticatedApiContext } from '../api/context/AuthenticatedApiContext';
import { APIRequestContext } from '@playwright/test';

type TestFixtures = {
  loginPage: LoginPage;
  userApi: UserApi;
  authenticatedRequest: APIRequestContext;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  userApi: async ({ request }, use) => {
    await use(new UserApi(request));
  },

  authenticatedRequest: async ({}, use) => {
    const authContext = new AuthenticatedApiContext('demo-token');

    const authenticatedRequest = await authContext.create();

    await use(authenticatedRequest);

    await authenticatedRequest.dispose();
  },
});

export { expect };