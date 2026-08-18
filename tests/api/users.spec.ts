import { test, expect } from '../../fixtures/testFixtures';
import {
  expectStatus,
  expectSuccessfulResponse,
} from '../../utils/api/apiAssertions';

test.describe('Users API', () => {

  test('should fetch all users', async ({ userApi }) => {
    const response = await userApi.getUsers();

    await expectSuccessfulResponse(response);
    await expectStatus(response, 200);

    const users = await response.json();

    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
  });

  test('should fetch a user by ID', async ({ userApi }) => {
    const response = await userApi.getUserById(1);

    await expectSuccessfulResponse(response);
    await expectStatus(response, 200);

    const user = await response.json();

    expect(user.id).toBe(1);
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
  });

  test('should create a user', async ({ userApi }) => {
    const userData = {
      name: 'Vikas Bhat',
      username: 'vikas',
      email: 'vikas@example.com',
    };

    const response = await userApi.createUser(userData);

    await expectStatus(response, 201);

    const createdUser = await response.json();

    expect(createdUser).toHaveProperty('id');
    expect(createdUser.name).toBe(userData.name);
    expect(createdUser.email).toBe(userData.email);
  });

  test('should chain user ID from one API response to another request', async ({
  userApi,
}) => {
  // Step 1: Get users
  const usersResponse = await userApi.getUsers();

  await expectSuccessfulResponse(usersResponse);
  await expectStatus(usersResponse, 200);

  const users = await usersResponse.json();

  expect(Array.isArray(users)).toBeTruthy();
  expect(users.length).toBeGreaterThan(0);

  // Step 2: Extract dynamic user ID
  const userId = users[0].id;

  expect(userId).toBeDefined();

  // Step 3: Use dynamic ID in the next API request
  const userResponse = await userApi.getUserById(userId);

  await expectSuccessfulResponse(userResponse);
  await expectStatus(userResponse, 200);

  // Step 4: Validate response
  const user = await userResponse.json();

  expect(user.id).toBe(userId);
  expect(user).toHaveProperty('name');
  expect(user).toHaveProperty('email');
});

});