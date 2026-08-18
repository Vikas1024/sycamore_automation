import { APIResponse, expect } from '@playwright/test';

export async function expectStatus(
  response: APIResponse,
  expectedStatus: number,
): Promise<void> {
  expect(response.status()).toBe(expectedStatus);
}

export async function expectSuccessfulResponse(
  response: APIResponse,
): Promise<void> {
  expect(response.ok()).toBeTruthy();
}