import { chromium, FullConfig } from '@playwright/test';
import { waitForServerReady, waitForDatabaseReady } from '../utils/api/test-helpers';

async function globalSetup(config: FullConfig) {
	console.log('🚀 Starting global setup...');

	const browser = await chromium.launch();
	const context = await browser.newContext();
	const request = context.request;

	try {
		// Wait for server to be ready
		console.log('⏳ Waiting for server to be ready...');
		await waitForServerReady(request);

		// Wait for database to be ready
		console.log('⏳ Waiting for database to be ready...');
		await waitForDatabaseReady(request);

		console.log('✅ Global setup completed successfully');
	} catch (error) {
		console.error('❌ Global setup failed:', error);
		throw error;
	} finally {
		await context.close();
		await browser.close();
	}
}

export default globalSetup;
