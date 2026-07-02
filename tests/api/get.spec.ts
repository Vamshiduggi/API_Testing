import { test, expect } from '@playwright/test';

test('Simple Get Request', async ({ request }) => {
    const response = await request.get(`https://jsonplaceholder.typicode.com/users/1`);
    const responseObject=await response.json();
    console.log(responseObject);
    expect(responseObject.address.street).toEqual(`Kulas Light`);
});