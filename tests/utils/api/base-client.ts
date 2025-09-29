import { APIRequestContext, APIResponse } from '@playwright/test';

export interface ApiSuccessResponse<T = any> {
	message: string;
	data: T;
}

export interface ApiErrorResponse {
	error: string;
}

export const baseURL = process.env.API_BASE_URL || 'http://localhost:8080';
export const apiV1Base = process.env.API_V1_BASE || '/api/v1';

export const buildUrl = (endpoint: string): string => `${baseURL}${apiV1Base}${endpoint}`;

export const deleteRequest = async (
	request: APIRequestContext,
	endpoint: string,
	headers: Record<string, string> = {}
): Promise<APIResponse> => await request.delete(buildUrl(endpoint), { headers });

export const getRequest = async (
	request: APIRequestContext,
	endpoint: string,
	params?: Record<string, string | number>,
	headers: Record<string, string> = {}
): Promise<APIResponse> => {
	let url = buildUrl(endpoint);
	if (params) {
		const searchParams = new URLSearchParams();
		Object.entries(params).forEach(([key, value]) =>
			searchParams.append(key, value.toString())
		);
		url += `?${searchParams.toString()}`;
	}
	return await request.get(url, { headers });
};

export const postRequest = async (
	request: APIRequestContext,
	endpoint: string,
	data: any,
	headers: Record<string, string> = {}
): Promise<APIResponse> =>
	await request.post(buildUrl(endpoint), {
		data,
		headers: { 'Content-Type': 'application/json', ...headers },
	});

export const putRequest = async (
	request: APIRequestContext,
	endpoint: string,
	data: any,
	headers: Record<string, string> = {}
): Promise<APIResponse> =>
	await request.put(buildUrl(endpoint), {
		data,
		headers: { 'Content-Type': 'application/json', ...headers },
	});

export const checkDatabaseHealth = async (request: APIRequestContext): Promise<APIResponse> =>
	await request.get(buildUrl('/db-health'));

export const checkServerHealth = async (request: APIRequestContext): Promise<APIResponse> =>
	await request.get(buildUrl('/health'));

export const expectErrorResponse = async (
	response: APIResponse,
	expectedStatus: number
): Promise<ApiErrorResponse> => {
	if (response.status() !== expectedStatus) {
		const errorBody = await response.text();
		throw new Error(
			`Expected status ${expectedStatus}, got ${response.status()}. Response: ${errorBody}`
		);
	}
	return await response.json();
};

export const expectSuccessResponse = async <T = any>(
	response: APIResponse,
	expectedStatus: number = 200
): Promise<ApiSuccessResponse<T>> => {
	if (response.status() !== expectedStatus) {
		const errorBody = await response.text();
		throw new Error(
			`Expected status ${expectedStatus}, got ${response.status()}. Response: ${errorBody}`
		);
	}
	return await response.json();
};

export const isDatabaseHealthy = async (request: APIRequestContext): Promise<boolean> => {
	try {
		const response = await checkDatabaseHealth(request);
		return response.status() === 200;
	} catch {
		return false;
	}
};

export const isServerHealthy = async (request: APIRequestContext): Promise<boolean> => {
	try {
		const response = await checkServerHealth(request);
		return response.status() === 200;
	} catch {
		return false;
	}
};

export const parseResponseJson = async <T = any>(response: APIResponse): Promise<T> =>
	await response.json();
