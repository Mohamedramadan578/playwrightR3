import { APIRequestContext } from "@playwright/test";
import ApiHelper from "../../utility/Api";

export default class BaseApi {
  protected readonly request: APIRequestContext;
  protected readonly apiHelper: ApiHelper;
  protected readonly baseUrl: string;

  constructor(request: APIRequestContext, baseUrl = process.env.API_BASE_URL ?? 'https://api.restful-api.dev') {
    this.request = request;
    this.apiHelper = new ApiHelper(request);
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }
}