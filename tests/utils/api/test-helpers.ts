import { APIRequestContext } from '@playwright/test';
import { isDatabaseHealthy, isServerHealthy } from './base-client';

export const generateTestReport = (results: {
	passed: number;
	failed: number;
	total: number;
}): string => {
	const { passed, failed, total } = results;
	const passRate = ((passed / total) * 100).toFixed(2);

	return `
📊 Test Report Summary:
- Total Tests: ${total}
- Passed: ${passed}
- Failed: ${failed}
- Pass Rate: ${passRate}%
	`.trim();
};

export const logTestStep = (step: string, data?: any): void => {
	const timestamp = new Date().toISOString();
	console.log(`[${timestamp}] 📝 ${step}`);
	if (data) {
		console.log('Data:', JSON.stringify(data, null, 2));
	}
};

export const retryWithBackoff = async <T>(
	fn: () => Promise<T>,
	maxRetries: number = 3,
	baseDelay: number = 1000
): Promise<T> => {
	let lastError: Error;

	for (let i = 0; i < maxRetries; i++) {
		try {
			return await fn();
		} catch (error) {
			lastError = error as Error;

			if (i < maxRetries - 1) {
				const delay = baseDelay * Math.pow(2, i);
				console.log(`Retry ${i + 1}/${maxRetries} failed, waiting ${delay}ms...`);
				await sleep(delay);
			}
		}
	}

	throw lastError!;
};

export const sleep = async (ms: number): Promise<void> =>
	new Promise((resolve) => setTimeout(resolve, ms));

export const validateResponseTime = (startTime: number, maxTime: number = 5000): void => {
	const responseTime = Date.now() - startTime;
	if (responseTime > maxTime) {
		throw new Error(`Response time ${responseTime}ms exceeded maximum ${maxTime}ms`);
	}
};

export const validateResponseHeaders = (
	headers: Record<string, string>,
	expectedHeaders: Record<string, string | RegExp>
): void => {
	for (const [key, expectedValue] of Object.entries(expectedHeaders)) {
		const actualValue = headers[key];

		if (!actualValue) {
			throw new Error(`Missing expected header: ${key}`);
		}

		if (typeof expectedValue === 'string') {
			if (actualValue !== expectedValue) {
				throw new Error(
					`Header ${key} mismatch. Expected: ${expectedValue}, Got: ${actualValue}`
				);
			}
		} else if (expectedValue instanceof RegExp) {
			if (!expectedValue.test(actualValue)) {
				throw new Error(
					`Header ${key} does not match pattern. Expected: ${expectedValue}, Got: ${actualValue}`
				);
			}
		}
	}
};

export const waitForDatabaseReady = async (
	request: APIRequestContext,
	maxRetries: number = 30,
	retryDelay: number = 2000
): Promise<void> => {
	for (let i = 0; i < maxRetries; i++) {
		try {
			const isHealthy = await isDatabaseHealthy(request);
			if (isHealthy) {
				console.log(`✅ Database is ready after ${i + 1} attempts`);
				return;
			}
		} catch (error) {
			console.log(`⏳ Database not ready, attempt ${i + 1}/${maxRetries}`);
		}

		if (i < maxRetries - 1) {
			await sleep(retryDelay);
		}
	}

	throw new Error(`Database failed to become ready after ${maxRetries} attempts`);
};

export const waitForServerReady = async (
	request: APIRequestContext,
	maxRetries: number = 30,
	retryDelay: number = 2000
): Promise<void> => {
	for (let i = 0; i < maxRetries; i++) {
		try {
			const isHealthy = await isServerHealthy(request);
			if (isHealthy) {
				console.log(`✅ Server is ready after ${i + 1} attempts`);
				return;
			}
		} catch (error) {
			console.log(`⏳ Server not ready, attempt ${i + 1}/${maxRetries}`);
		}

		if (i < maxRetries - 1) {
			await sleep(retryDelay);
		}
	}

	throw new Error(`Server failed to become ready after ${maxRetries} attempts`);
};
