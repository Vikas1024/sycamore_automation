import { APIRequestContext, APIResponse } from '@playwright/test';
import { config } from '../utils/config';
import { User } from './models/User';

export class UserApi {
  private readonly request: APIRequestContext;
  private readonly baseUrl = config.apiBaseUrl;
  private readonly basePath = '/users';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getUsers(): Promise<APIResponse> {
    return await this.request.get(`${this.baseUrl}${this.basePath}`);
  }

  async getUserById(userId: number): Promise<APIResponse> {
    return await this.request.get(
      `${this.baseUrl}${this.basePath}/${userId}`,
    );
  }

  async createUser(userData: Partial<User>): Promise<APIResponse> {
    return await this.request.post(`${this.baseUrl}${this.basePath}`, {
      data: userData,
    });
  }

  async getUser(userId: number): Promise<APIResponse> {
  return await this.request.get(
    `${this.baseUrl}${this.basePath}/${userId}`,
    );
  }
}