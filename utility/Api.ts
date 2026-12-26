import { APIRequestContext, APIResponse } from "@playwright/test";

export type ApiRequestOptions = {
  failOnStatusCode?: boolean;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  timeout?: number;
};

export default class ApiHelper {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getApi(url: string, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.request.get(url, {
      headers: options.headers,
      params: options.params,
      timeout: options.timeout,
      failOnStatusCode: options.failOnStatusCode,
    });
  }

  async postApi(url: string, data?: unknown, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.request.post(url, {
      data,
      headers: options.headers,
      params: options.params,
      timeout: options.timeout,
      failOnStatusCode: options.failOnStatusCode,
    });
  }

  async putApi(url: string, data?: unknown, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.request.put(url, {
      data,
      headers: options.headers,
      params: options.params,
      timeout: options.timeout,
      failOnStatusCode: options.failOnStatusCode,
    });
  }

  async patchApi(url: string, data?: unknown, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.request.patch(url, {
      data,
      headers: options.headers,
      params: options.params,
      timeout: options.timeout,
      failOnStatusCode: options.failOnStatusCode,
    });
  }

  async deleteApi(url: string, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.request.delete(url, {
      headers: options.headers,
      params: options.params,
      timeout: options.timeout,
      failOnStatusCode: options.failOnStatusCode,
    });
  }
}