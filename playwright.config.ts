import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export default defineConfig({
	testDir: './tests',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 1 : undefined,
	reporter: [
		['html'],
		['json', { outputFile: 'test-results/results.json' }],
		['junit', { outputFile: 'test-results/results.xml' }],
	],
	globalSetup: require.resolve('./tests/setup/global-setup'),
	use: {
		baseURL: process.env.API_BASE_URL || 'http://localhost:8080',
		extraHTTPHeaders: {
			'Content-Type': 'application/json',
		},
		trace: 'on-first-retry',
	},
	webServer: {
		command: 'echo "Server should be started manually"',
		url: 'http://localhost:8080',
		reuseExistingServer: true,
		timeout: 120 * 1000,
	},
	projects: [
		{
			name: 'API Tests',
			testMatch: '**/api/**/*.spec.ts',
		},
		{
			name: 'Web UI Tests',
			testMatch: '**/web/**/*.spec.ts',
			use: {
				baseURL: process.env.WEB_BASE_URL || 'http://localhost:3001',
			},
		},
	],
});
