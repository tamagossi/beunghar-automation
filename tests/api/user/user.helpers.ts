import { APIResponse, expect } from '@playwright/test';
import { CreateUserRequest, UserResponse } from './user.interface';
import { USER_TEST_CONSTANTS } from './user.data';

export const assertSuccessfulUserCreation = async (
	response: APIResponse,
	expectedUser: CreateUserRequest
): Promise<UserResponse> => {
	const user = await validateUserResponse(response, expectedUser);

	expect(user.id).toBeTruthy();
	expect(user.name).toBe(expectedUser.name);
	expect(user.email).toBe(expectedUser.email);
	expect(['active', 'inactive', 'pending']).toContain(user.status);

	const createdAt = new Date(user.created_at);
	const updatedAt = new Date(user.updated_at);
	expect(createdAt).toBeInstanceOf(Date);
	expect(updatedAt).toBeInstanceOf(Date);
	expect(createdAt.getTime()).toBeLessThanOrEqual(Date.now());
	expect(updatedAt.getTime()).toBeLessThanOrEqual(Date.now());

	return user;
};

export const assertUserCreationFailure = async (
	response: APIResponse,
	expectedStatus: number,
	expectedErrorMessage?: string
): Promise<void> => {
	expect(response.status()).toBe(expectedStatus);

	const responseBody = await response.json();
	expect(responseBody).toHaveProperty('error');

	if (expectedErrorMessage) {
		expect(responseBody.error).toContain(expectedErrorMessage);
	}
};

export const validateUserResponse = async (
	response: APIResponse,
	expectedUser: CreateUserRequest
): Promise<UserResponse> => {
	expect(response.status()).toBe(USER_TEST_CONSTANTS.HTTP_STATUS.CREATED);

	const responseBody = await response.json();
	expect(responseBody).toHaveProperty('data');
	expect(responseBody).toHaveProperty(
		'message',
		USER_TEST_CONSTANTS.MESSAGES.SUCCESS.USER_CREATED
	);

	const user = responseBody.data;
	expect(user).toHaveProperty('id');
	expect(user).toHaveProperty('name', expectedUser.name);
	expect(user).toHaveProperty('email', expectedUser.email);
	expect(user).toHaveProperty('status');
	expect(user).toHaveProperty('created_at');
	expect(user).toHaveProperty('updated_at');

	expect(typeof user.id).toBe('string');
	expect(typeof user.name).toBe('string');
	expect(typeof user.email).toBe('string');
	expect(typeof user.status).toBe('string');
	expect(typeof user.created_at).toBe('string');
	expect(typeof user.updated_at).toBe('string');

	return user;
};
