import { expect, Page, Locator } from '@playwright/test';

export class SignupPage {
	readonly page: Page;
	readonly nameInput: Locator;
	readonly emailInput: Locator;
	readonly passwordInput: Locator;
	readonly confirmPasswordInput: Locator;
	readonly submitBtn: Locator;

	constructor(page: Page) {
		this.page = page;
		this.nameInput = page.getByTestId('signup-name-input');
		this.emailInput = page.getByTestId('signup-email-input');
		this.passwordInput = page.getByTestId('signup-password-input');
		this.confirmPasswordInput = page.getByTestId('signup-confirm-password-input');
		this.submitBtn = page.getByTestId('signup-submit');
	}

	async goto(base = 'http://localhost:3000') {
		await this.page.goto(`${base}/signup`);
	}

	async fillName(name: string) {
		await this.nameInput.fill(name);
	}

	async fillEmail(email: string) {
		await this.emailInput.fill(email);
	}

	async fillPassword(password: string) {
		await this.passwordInput.fill(password);
	}

	async fillConfirmPassword(confirmPassword: string) {
		await this.confirmPasswordInput.fill(confirmPassword);
	}

	async submit() {
		await this.submitBtn.click();
	}

	async expectSubmitDisabled() {
		await expect(this.submitBtn).toBeDisabled();
	}

	async expectSubmitEnabled() {
		await expect(this.submitBtn).toBeEnabled();
	}

	getByText(text: string) {
		return this.page.getByText(text, { exact: false });
	}

	async interceptSignupSuccess(response: Record<string, unknown> = {}) {
		await this.page.route('**/v1/users', async (route) => {
			await route.fulfill({
				status: 201,
				contentType: 'application/json',
				body: JSON.stringify({ id: '1', ...response }),
			});
		});
	}

	async interceptSignupError(status: number, body: unknown) {
		await this.page.route('**/v1/users', async (route) => {
			const isJson = typeof body === 'object';
			await route.fulfill({
				status,
				contentType: isJson ? 'application/json' : 'text/plain',
				body: isJson ? JSON.stringify(body) : String(body),
			});
		});
	}
}
