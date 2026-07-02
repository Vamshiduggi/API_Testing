import { test, expect } from '@playwright/test';

const BASE_URL = 'https://reqres.in/api';

// ─── LIST USERS ───────────────────────────────────────────────
test('should list users on page 2', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users?page=2`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('data');
  expect(body.page).toBe(2);
  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data.length).toBeGreaterThan(0);
});

// ─── SINGLE USER ──────────────────────────────────────────────
test('should get a single user by ID', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users/2`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.data).toHaveProperty('id', 2);
  expect(body.data).toHaveProperty('email');
  expect(body.data).toHaveProperty('first_name');
});

// ─── SINGLE USER NOT FOUND ────────────────────────────────────
test('should return 404 for non-existent user', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users/23`);

  expect(response.status()).toBe(404);

  const body = await response.json();
  expect(body).toEqual({});
});

// ─── CREATE USER ──────────────────────────────────────────────
test('should create a new user', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/users`, {
    data: {
      name: 'Morpheus',
      job: 'leader',
    },
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.name).toBe('Morpheus');
  expect(body.job).toBe('leader');
  expect(body).toHaveProperty('id');
  expect(body).toHaveProperty('createdAt');
});

// ─── UPDATE USER (PUT) ────────────────────────────────────────
test('should fully update an existing user using PUT', async ({ request }) => {
  const response = await request.put(`${BASE_URL}/users/2`, {
    data: {
      name: 'Morpheus',
      job: 'zion resident',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.name).toBe('Morpheus');
  expect(body.job).toBe('zion resident');
  expect(body).toHaveProperty('updatedAt');
});

// ─── UPDATE USER (PATCH) ──────────────────────────────────────
test('should partially update an existing user using PATCH', async ({ request }) => {
  const response = await request.patch(`${BASE_URL}/users/2`, {
    data: {
      job: 'senior zion resident',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.job).toBe('senior zion resident');
  expect(body).toHaveProperty('updatedAt');
});

// ─── DELETE USER ──────────────────────────────────────────────
test('should delete a user and return 204', async ({ request }) => {
  const response = await request.delete(`${BASE_URL}/users/2`);

  expect(response.status()).toBe(204);
});

// ─── REGISTER - SUCCESS ───────────────────────────────────────
test('should register a user successfully', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/register`, {
    data: {
      email: 'eve.holt@reqres.in',
      password: 'pistol',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('id');
  expect(body).toHaveProperty('token');
});

// ─── REGISTER - FAILURE ───────────────────────────────────────
test('should fail to register without a password', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/register`, {
    data: {
      email: 'sydney@fife',
    },
  });

  expect(response.status()).toBe(400);

  const body = await response.json();
  expect(body.error).toBe('Missing password');
});

// ─── LOGIN - SUCCESS ──────────────────────────────────────────
test('should login successfully', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/login`, {
    data: {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('token');
});

// ─── LOGIN - FAILURE ──────────────────────────────────────────
test('should fail to login without a password', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/login`, {
    data: {
      email: 'peter@klaven.com',
    },
  });

  expect(response.status()).toBe(400);

  const body = await response.json();
  expect(body.error).toBe('Missing password');
});

// ─── LIST RESOURCES ───────────────────────────────────────────
test('should list all unknown resources', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/unknown`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('data');
  expect(Array.isArray(body.data)).toBeTruthy();
});

// ─── SINGLE RESOURCE ──────────────────────────────────────────
test('should get a single unknown resource', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/unknown/2`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.data).toHaveProperty('id', 2);
  expect(body.data).toHaveProperty('name');
  expect(body.data).toHaveProperty('color');
});

// ─── RESOURCE NOT FOUND ───────────────────────────────────────
test('should return 404 for non-existent resource', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/unknown/23`);

  expect(response.status()).toBe(404);

  const body = await response.json();
  expect(body).toEqual({});
});

// ─── DELAYED RESPONSE ─────────────────────────────────────────
test('should handle delayed response within timeout', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users?delay=2`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('data');
  expect(Array.isArray(body.data)).toBeTruthy();
});