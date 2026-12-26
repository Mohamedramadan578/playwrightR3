import { APIResponse } from "@playwright/test";
import BaseApi from "./BaseApi";

export interface ObjectData {
  year?: number;
  price?: number;
  'CPU model'?: string;
  'Hard disk size'?: string;
  color?: string;
  [key: string]: unknown;
}

export interface ObjectPayload {
  name: string;
  data: ObjectData;
}

export type ObjectPatchPayload = Partial<ObjectPayload>;

export default class ApiPage extends BaseApi {
  private readonly objectPathParam = 'objects';
  private readonly jsonHeaders = { 'Content-Type': 'application/json' };

  private get fullUrl(): string {
    return `${this.baseUrl}/${this.objectPathParam}`;
  }

  private getObjectUrl(id: string): string {
    if (!id) {
      throw new Error('Object id is required for this operation.');
    }

    return `${this.fullUrl}/${id}`;
  }

  async createObject(payload: ObjectPayload): Promise<APIResponse> {
    return this.apiHelper.postApi(this.fullUrl, payload, {
      headers: this.jsonHeaders,
    });
  }

  async getAllObjects(): Promise<APIResponse> {
    return this.apiHelper.getApi(this.fullUrl);
  }

  async getObjectById(id: string): Promise<APIResponse> {
    return this.apiHelper.getApi(this.getObjectUrl(id));
  }

  async updateObject(id: string, payload: ObjectPayload): Promise<APIResponse> {
    return this.apiHelper.putApi(this.getObjectUrl(id), payload, {
      headers: this.jsonHeaders,
    });
  }

  async patchObject(id: string, payload: ObjectPatchPayload): Promise<APIResponse> {
    return this.apiHelper.patchApi(this.getObjectUrl(id), payload, {
      headers: this.jsonHeaders,
    });
  }

  async deleteObject(id: string): Promise<APIResponse> {
    return this.apiHelper.deleteApi(this.getObjectUrl(id));
  }
}