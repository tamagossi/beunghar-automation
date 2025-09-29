import { APIRequestContext, APIResponse } from '@playwright/test';
import { CreateUserRequest } from './user.interface';

const BASE_URL = process.env.API_BASE_URL || 'http://localhost:8080';
const API_ENDPOINTS = {
	USERS: '/api/v1/users',
};
export const createUser = async (
	request: APIRequestContext,
	userData: CreateUserRequest
): Promise<APIResponse> => {
	return await request.post(`${BASE_URL}${API_ENDPOINTS.USERS}`, {
		data: userData,
		headers: {
			'Content-Type': 'application/json',
		},
	});
};
