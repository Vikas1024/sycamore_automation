import { APIRequestContext, request } from '@playwright/test';

export class AuthenticatedApiContext {
  private readonly token: string;

  constructor(token: string) {
    this.token = token;
  }

  async create(): Promise<APIRequestContext> {
    return await request.newContext({
      extraHTTPHeaders: {
        Authorization: `Bearer ${this.token}`,
        Accept: 'application/json',
      },
    });
  }
}