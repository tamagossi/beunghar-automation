import { test } from '@playwright/test';
import {
	createUser,
	generateValidUser,
	generateInvalidUserData,
	generateEdgeCaseUsers,
	generateDuplicateEmailData,
	assertSuccessfulUserCreation,
	assertUserCreationFailure,
	USER_TEST_CONSTANTS,
} from './index';
import { logTestStep, validateResponseHeaders, validateResponseTime } from '../../utils/api';

test.describe('Create User API', () => {
	test('should create a user with valid data', async ({ request }) => {
		const startTime = Date.now();
		const userData = generateValidUser();

		logTestStep('Creating user with valid data', {
			name: userData.name,
			email: userData.email,
		});

		const response = await createUser(request, userData);

		await assertSuccessfulUserCreation(response, userData);
		validateResponseHeaders(response.headers(), {
			'content-type': 'application/json',
		});
		validateResponseTime(startTime);

		logTestStep('User created successfully');
	});

	test('should handle invalid user data', async ({ request }) => {
		const invalidUsers = generateInvalidUserData();

		for (const invalidUser of invalidUsers) {
			logTestStep('Testing invalid user data', {
				name: invalidUser.name,
				email: invalidUser.email,
				expectedError: invalidUser.expectedError,
			});

			const response = await createUser(request, invalidUser as any);

			await assertUserCreationFailure(
				response,
				invalidUser.expectedStatus,
				invalidUser.expectedError
			);

			validateResponseHeaders(response.headers(), {
				'content-type': 'application/json',
			});
		}
	});

	test('should handle edge cases', async ({ request }) => {
		const edgeCaseUsers = generateEdgeCaseUsers();

		for (const edgeUser of edgeCaseUsers) {
			logTestStep('Testing edge case user', { name: edgeUser.name, email: edgeUser.email });

			const response = await createUser(request, edgeUser);

			// Edge cases should succeed
			validateResponseHeaders(response.headers(), {
				'content-type': 'application/json',
			});
		}
	});

	test('should reject duplicate email', async ({ request }) => {
		const duplicateUsers = generateDuplicateEmailData();
		const [firstUser, secondUser] = duplicateUsers;

		// Create first user
		logTestStep('Creating first user', { name: firstUser.name, email: firstUser.email });
		const firstResponse = await createUser(request, firstUser);
		await assertSuccessfulUserCreation(firstResponse, firstUser);

		// Try to create second user with same email
		logTestStep('Attempting to create user with duplicate email', {
			name: secondUser.name,
			email: secondUser.email,
		});
		const secondResponse = await createUser(request, secondUser);

		await assertUserCreationFailure(
			secondResponse,
			USER_TEST_CONSTANTS.HTTP_STATUS.CONFLICT,
			USER_TEST_CONSTANTS.MESSAGES.ERROR.EMAIL_EXISTS
		);

		validateResponseHeaders(secondResponse.headers(), {
			'content-type': 'application/json',
		});
	});

	test('should validate response time', async ({ request }) => {
		const userData = generateValidUser();
		const startTime = Date.now();

		logTestStep('Testing response time for user creation');

		const response = await createUser(request, userData);

		await assertSuccessfulUserCreation(response, userData);
		validateResponseTime(startTime, 3000); // Max 3 seconds

		logTestStep('Response time validation passed');
	});
});
