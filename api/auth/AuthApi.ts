import {
  APIRequestContext,
  APIResponse,
} from '@playwright/test';
import { config } from '../../utils/config';
import { AuthToken } from '../models/AuthToken';

export class AuthApi {
  private readonly request: APIRequestContext;
  private readonly baseUrl = config.apiBaseUrl;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async login(
    username: string,
    password: string,
  ): Promise<APIResponse> {
    return await this.request.post(`${this.baseUrl}/login`, {
      data: {
        username,
        password,
      },
    });
  }

  async extractToken(response: APIResponse): Promise<AuthToken> {
    const body = await response.json();

    return {
      accessToken: body.accessToken || body.token,
      tokenType: body.tokenType || 'Bearer',
      expiresIn: body.expiresIn,
    };
  }
}