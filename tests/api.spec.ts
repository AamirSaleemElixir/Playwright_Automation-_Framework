import { test, expect } from './fixtures/fixtures.js';
import { DataGenerator } from './utils/dataGenerator.js';
//import { test, expect, APIRequestContext } from '@playwright/test';

// 1. Define Interfaces for Type Safety

/**
 * Interface for the request payload (the body sent to the login endpoint).
 */
interface LoginPayload {
  username: string;
  password: string;
}

/**
 * Interface for the expected successful response body.
 * Adjust these properties based on what your actual API returns.
 */
interface LoginResponse {
  token: string;
  expires_in: number;
  message: string;
}
/**
 * Test Suite: API Testing with Playwright
 * Demonstrates API testing using Playwright's request context
 * 
 */

test('Should successfully authenticate and retrieve an API token', async ({ request }) => {
  // 2. Define API Endpoint and Credentials
  const loginUrl: string = 'https://deltadefenders-qa.elixirlab.net/tango/api/tickets'; // 👈 Replace with your actual login URL
  const username: string = 'aamir';
  const password: string = '111';

  // 3. Prepare the Typed Request Payload
  const loginPayload: LoginPayload = {
    username: username,
    password: password,
  };

  // 4. Make the POST Request for Authentication
  console.log(`Attempting login for user: ${username}`);
  
  const response = await request.post(loginUrl, {
    data: loginPayload,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Check Status Code
  expect(response.status()).toBe(200);

  // Parse and Type-Assert the Response Body
  const responseBody: LoginResponse = await response.json();
  
  // Check for the required 'token' property and its type
  expect(responseBody).toHaveProperty('token');
  expect(typeof responseBody.token).toBe('string');
  
  // Store the retrieved token
  const authToken: string = responseBody.token;
  console.log('✅ Successfully retrieved token:', authToken);


// test.describe('API Testing Examples', () => {
//   test.beforeAll(async () => {
//     console.log('🌐 API Testing Suite Started');
//   });

//   test('should make GET request to API', async ({ request }) => {
//     // Arrange
     
//       //const credentialsBase64 = Buffer.from(`${username}:${password}`).toString('base64');
//       const apiUrl = 'https://deltadefenders-qa.elixirlab.net/tango/api/tickets';
//     // ...
// });
//     // Act
//     const response =  request.get(apiUrl)

//     //ssert
//     expect(response.ok()).toBeTruthy();
//     expect(response.status()).toBe(200);

//     const data = await response.json();
//     expect(data.ticket).toBe("");
//     console.log('✅ GET request successful:', data.title);
//   });

//   test('should make POST request to API', async ({ request }) => {
//     // Arrange
//     const apiUrl = 'https://jsonplaceholder.typicode.com/posts';
//     const postData = {
//       title: 'Test Post',
//       body: 'This is a test post created by Playwright',
//       userId: 1,
//     };

//     // Act
//     const response = await request.post(apiUrl, {
//       data: postData,
//     });

//     // Assert
//     expect(response.ok()).toBeTruthy();
//     expect(response.status()).toBe(201);

//     const data = await response.json();
//     expect(data.title).toBe(postData.title);
//     console.log('✅ POST request successful, created post ID:', data.id);
//   });

//   test('should make PUT request to API', async ({ request }) => {
//     // Arrange
//     const apiUrl = 'https://jsonplaceholder.typicode.com/posts/1';
//     const updateData = {
//       id: 1,
//       title: 'Updated Post Title',
//       body: 'Updated post body',
//       userId: 1,
//     };

//     // Act
//     const response = await request.put(apiUrl, {
//       data: updateData,
//     });

//     // Assert
//     expect(response.ok()).toBeTruthy();
//     const data = await response.json();
//     expect(data.title).toBe(updateData.title);
//     console.log('✅ PUT request successful');
//   });

//   test('should make DELETE request to API', async ({ request }) => {
//     // Arrange
//     const apiUrl = 'https://jsonplaceholder.typicode.com/posts/1';

//     // Act
//     const response = await request.delete(apiUrl);

//     // Assert
//     expect(response.ok()).toBeTruthy();
//     expect(response.status()).toBe(200);
//     console.log('✅ DELETE request successful');
//   });

//   test('should handle API errors gracefully', async ({ request }) => {
//     // Arrange
//     const apiUrl = 'https://jsonplaceholder.typicode.com/posts/999999';

//     // Act
//     const response = await request.get(apiUrl);

//     // Assert
//     expect(response.status()).toBe(200); // JSONPlaceholder returns 200 for non-existent resources
//     console.log('✅ Error handling test passed');
//   });

//   test('should make API request with custom headers', async ({ request }) => {
//     // Arrange
//     const apiUrl = 'https://jsonplaceholder.typicode.com/posts';
//     const customHeaders = {
//       'Custom-Header': 'test-value',
//       'Authorization': 'Bearer test-token',
//     };

//     // Act
//     const response = await request.get(apiUrl, {
//       headers: customHeaders,
//     });

//     // Assert
//     expect(response.ok()).toBeTruthy();
//     console.log('✅ Request with custom headers successful');
//   });

//   test('should measure API response time', async ({ request }) => {
//     // Arrange
//     const apiUrl = 'https://jsonplaceholder.typicode.com/posts';

//     // Act
//     const startTime = Date.now();
//     const response = await request.get(apiUrl);
//     const endTime = Date.now();
//     const responseTime = endTime - startTime;

//     // Assert
//     expect(response.ok()).toBeTruthy();
//     expect(responseTime).toBeLessThan(5000); // Response should be faster than 5 seconds
//     console.log(`✅ API response time: ${responseTime}ms`);
//   });
});
