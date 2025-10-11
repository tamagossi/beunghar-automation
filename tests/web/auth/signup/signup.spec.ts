import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { SignupPage } from './signup.page';

test.describe('Signup', () => {
	test.describe('Happy Path', () => {
		test('creates account and navigates to /signin on success', async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.goto('http://localhost:3000');

			await signup.interceptSignupSuccess({
				email: faker.internet.email(),
				name: faker.person.fullName(),
			});

			const name = faker.person.fullName();
			const email = faker.internet.email();
			const password = faker.internet.password({ length: 12 });

			await signup.fillName(name);
			await signup.fillEmail(email);
			await signup.fillPassword(password);
			await signup.fillConfirmPassword(password);

			await signup.expectSubmitEnabled();
			await signup.submit();

			await page.waitForURL('**/signin');
			expect(page.url()).toContain('/signin');
		});
	});

	test.describe('Error Handling', () => {
		test('shows toast with backend JSON message on 400', async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.goto('http://localhost:3000');

			await signup.interceptSignupError(400, { message: 'Email already exists' });

			const name = faker.person.fullName();
			const email = faker.internet.email();
			const password = faker.internet.password({ length: 12 });

			await signup.fillName(name);
			await signup.fillEmail(email);
			await signup.fillPassword(password);
			await signup.fillConfirmPassword(password);

			await signup.submit();

			await expect(signup.getByText('Signup failed')).toBeVisible();
			await expect(signup.getByText('Email already exists')).toBeVisible();
			await expect(page).toHaveURL('http://localhost:3000/signup');
		});

		test('shows toast with backend text message on 500', async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.goto('http://localhost:3000');

			await signup.interceptSignupError(500, 'Internal Server Error');

			const name = faker.person.fullName();
			const email = faker.internet.email();
			const password = faker.internet.password({ length: 12 });

			await signup.fillName(name);
			await signup.fillEmail(email);
			await signup.fillPassword(password);
			await signup.fillConfirmPassword(password);

			await signup.submit();

			await expect(signup.getByText('Signup failed')).toBeVisible();
			await expect(signup.getByText('Internal Server Error')).toBeVisible();
			await expect(page).toHaveURL('http://localhost:3000/signup');
		});
	});

	test.describe('Edge Case Validations', () => {
		test.beforeEach(async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.goto('http://localhost:3000');
		});

		test('submit disabled when required fields empty', async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.expectSubmitDisabled();
		});

		test('name too short shows error and keeps submit disabled', async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.fillName('J');
			await signup.fillEmail('john@doe.com');
			await signup.fillPassword('password123');
			await signup.fillConfirmPassword('password123');
			await expect(page.getByTestId('signup-name-error')).toBeVisible();
			await signup.expectSubmitDisabled();
		});

		test('invalid email shows error', async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.fillName('John Doe');
			await signup.fillEmail('not-an-email');
			await signup.fillPassword('password123');
			await signup.fillConfirmPassword('password123');
			await expect(page.getByTestId('signup-email-error')).toBeVisible();
			await signup.expectSubmitDisabled();
		});

		test('password mismatch shows error', async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.fillName('John Doe');
			await signup.fillEmail('john@doe.com');
			await signup.fillPassword('password123');
			await signup.fillConfirmPassword('password321');
			await expect(page.getByTestId('signup-confirm-password-error')).toBeVisible();
			await signup.expectSubmitDisabled();
		});

		test('password too short shows error', async ({ page }) => {
			const signup = new SignupPage(page);
			await signup.fillName('John Doe');
			await signup.fillEmail('john@doe.com');
			await signup.fillPassword('short');
			await signup.fillConfirmPassword('short');
			await expect(page.getByTestId('signup-password-error')).toBeVisible();
			await signup.expectSubmitDisabled();
		});
	});
});
