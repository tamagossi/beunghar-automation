# BeungharSVC Automation Testing

This project contains automated tests for the BeungharSVC API using Playwright.

## 🚀 Quick Start

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn
-   BeungharSVC server running on `http://localhost:8080`

### Installation

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npm run install:browsers
```

3. Copy environment configuration:

```bash
cp .env.example .env
```

4. Update `.env` file with your configuration if needed.

## 🧪 Running Tests

### All Tests

```bash
npm test
```

### API Tests Only

```bash
npm run test:api
```

### User Module Tests

```bash
npm run test:user
```

### Debug Mode

```bash
npm run test:debug
```

### UI Mode (Interactive)

```bash
npm run test:ui
```

### Headed Mode (See Browser)

```bash
npm run test:headed
```

## 📁 Project Structure

```
beunghar-automation/
├── tests/
│   ├── api/
│   │   ├── user/
│   │   │   ├── create-user.spec.ts
│   │   │   └── user-validation.spec.ts
│   │   └── health/
│   │       └── health-check.spec.ts
│   └── utils/
│       ├── api-client.ts
│       ├── test-data.ts
│       └── assertions.ts
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## 🔧 Configuration

### Environment Variables

-   `API_BASE_URL`: Base URL for the API (default: http://localhost:8080)
-   `API_V1_BASE`: API version 1 base path (default: /api/v1)
-   `TEST_TIMEOUT`: Test timeout in milliseconds
-   `TEST_RETRIES`: Number of test retries on failure

### Playwright Configuration

The `playwright.config.ts` file contains:

-   Test directory structure
-   Reporter configuration (HTML, JSON, JUnit)
-   Browser and API testing setup
-   Timeout configurations

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npm run report
```

Reports are generated in:

-   `playwright-report/` - HTML report
-   `test-results/` - JSON and XML reports

## 🧩 Test Categories

### API Tests

-   **User Management**: Create, validate, and manage users
-   **Health Checks**: API and database health endpoints
-   **Error Handling**: Invalid requests and error responses
-   **Authentication**: Login and token validation (future)

### Test Data Management

-   Dynamic test data generation
-   Cleanup after tests
-   Database state management

## 🔍 Debugging

1. **Debug Mode**: Use `npm run test:debug` to step through tests
2. **UI Mode**: Use `npm run test:ui` for interactive debugging
3. **Traces**: Automatic trace collection on test failures
4. **Screenshots**: Captured on failures (for UI tests)

## 📝 Writing Tests

### API Test Example

```typescript
import { test, expect } from '@playwright/test';
import { ApiClient } from '../utils/api-client';

test.describe('User API', () => {
	test('should create user successfully', async ({ request }) => {
		const apiClient = new ApiClient(request);

		const userData = {
			name: 'John Doe',
			email: 'john@example.com',
			password: 'password123',
		};

		const response = await apiClient.createUser(userData);

		expect(response.status()).toBe(201);
		expect(await response.json()).toMatchObject({
			message: 'User created successfully',
			data: expect.objectContaining({
				name: userData.name,
				email: userData.email,
			}),
		});
	});
});
```

## 🚀 CI/CD Integration

The tests are configured for CI/CD with:

-   JUnit XML reports for test result integration
-   JSON reports for programmatic analysis
-   Configurable retry logic
-   Environment-specific configurations

## 🤝 Contributing

1. Follow the existing test structure
2. Use descriptive test names
3. Include proper assertions
4. Clean up test data
5. Update documentation for new test categories

## 📞 Support

For issues or questions:

1. Check the test reports for detailed error information
2. Review the Playwright documentation
3. Check the BeungharSVC API documentation
