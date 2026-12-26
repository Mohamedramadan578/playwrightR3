import { test, expect } from '@playwright/test';
import ApiPage, { ObjectPayload } from '../pages/Api/ApiPage';

test.describe.serial('API CRUD Flow', () => {
  let apiPage: ApiPage;
  let createdId: string;

  test.beforeEach(({ request }) => {
    apiPage = new ApiPage(request);
  });

  test('Post Api', async () => {
    const name = 'Apple MacBook m7';
    const year = 2025;
    const price = 300;
    const cpuModel = 'Intel Core i9';
    const hardDiskSize = '1 TB';

    const payload: ObjectPayload = {
      name,
      data: {
        year,
        price,
        'CPU model': cpuModel,
        'Hard disk size': hardDiskSize,
      },
    };

    const startTime = Date.now();
    const response = await apiPage.createObject(payload);
    const endTime = Date.now();
    const responseBody = await response.json();
    const responseHeader = response.headers();
    const responseStatus = response.status();

    console.log(responseBody);
    console.log(responseHeader);
    console.log(responseStatus);

    expect(responseStatus).toBe(200);
    expect(responseBody.id).toBeTruthy();
    expect(responseBody.name).toBe(name);
    expect(responseBody.data.year).toBe(year);
    expect(responseBody.data.price).toBe(price);
    expect(responseBody.data['CPU model']).toBe(cpuModel);
    expect(responseBody.data['Hard disk size']).toBe(hardDiskSize);

    const responseTime = endTime - startTime;
    console.log(responseTime);
    expect(responseTime).toBeLessThan(3000);

    createdId = responseBody.id;
  });

  test('Get Api', async () => {
    const startTime = Date.now();
    const response = await apiPage.getAllObjects();
    const endTime = Date.now();
    const responseBody = await response.json();
    const responseHeader = response.headers();
    const responseStatus = response.status();

    console.log(responseStatus);

    expect(responseStatus).toBe(200);
    expect(Array.isArray(responseBody)).toBe(true);
    expect(responseBody.length).toBeGreaterThan(0);
    expect(responseHeader['content-type']).toContain('application/json');

    const responseTime = endTime - startTime;
    console.log(responseTime);
    expect(responseTime).toBeLessThan(3000);
  });

  test('Get Api single object', async () => {
    const name = 'Apple MacBook m7';
    const year = 2025;

    const startTime = Date.now();
    const response = await apiPage.getObjectById(createdId);
    const endTime = Date.now();
    const responseBody = await response.json();
    const responseHeader = response.headers();

    expect(response.status()).toBe(200);
    expect(responseBody.id).toBe(createdId);
    expect(responseBody.name).toBe(name);
    expect(responseBody.data.year).toBe(year);
    expect(responseHeader['content-type']).toContain('application/json');
    expect(endTime - startTime).toBeLessThan(3000);
  });

  test('Put Api', async () => {
    const name = 'Apple MacBook m6 put after serialization';
    const year = 2025;
    const price = 300;
    const cpuModel = 'Intel Core i9';
    const hardDiskSize = '1 TB';
    const color = 'grey';

    const payload: ObjectPayload = {
      name,
      data: {
        year,
        price,
        'CPU model': cpuModel,
        'Hard disk size': hardDiskSize,
        color,
      },
    };

    const response = await apiPage.updateObject(createdId, payload);
    const responseBody = await response.json();

    expect(response.status()).toBe(200);
    expect(responseBody.id).toBe(createdId);
    expect(responseBody.name).toBe(name);
    expect(responseBody.data.color).toBe(color);
  });

  test('Patch Api', async () => {
    const response = await apiPage.patchObject(createdId, {
      name: 'Lenovo x2 patch after serialization',
    });

    const responseBody = await response.json();
    expect(response.status()).toBe(200);
    expect(responseBody.id).toBe(createdId);
    expect(responseBody.name).toBe('Lenovo x2 patch after serialization');
  });

  test('Delete Api', async () => {
    const response = await apiPage.deleteObject(createdId);
    const responseBody = await response.json();

    expect(response.status()).toBe(200);
    expect(responseBody.message).toBe(`Object with id = ${createdId} has been deleted.`);
  });
});