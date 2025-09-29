import { faker } from '@faker-js/faker';
import { CreateUserRequest } from './user.interface';

export const USER_TEST_CONSTANTS = {
	HTTP_STATUS: {
		OK: 200,
		CREATED: 201,
		BAD_REQUEST: 400,
		CONFLICT: 409,
		INTERNAL_SERVER_ERROR: 500,
	},
	MESSAGES: {
		SUCCESS: {
			USER_CREATED: 'User created successfully',
		},
		ERROR: {
			EMAIL_EXISTS: 'email already exists',
			INVALID_EMAIL: 'Invalid email format',
			MISSING_FIELD: 'Missing required field',
			NAME_TOO_LONG: 'Name must be less than 255 characters',
			NAME_TOO_SHORT: 'Name must be at least 2 characters',
			PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
		},
	},
} as const;

export const generateDuplicateEmailData = (): CreateUserRequest[] => {
	const email = generateUniqueEmail();
	return [
		{
			name: faker.person.fullName(),
			email,
			password: faker.internet.password({ length: 12 }),
		},
		{
			name: faker.person.fullName(),
			email,
			password: faker.internet.password({ length: 12 }),
		},
	];
};

export const generateEdgeCaseUsers = (): CreateUserRequest[] => [
	{
		name: 'A'.repeat(2),
		email: generateUniqueEmail(),
		password: 'a'.repeat(8),
	},
	{
		name: 'B'.repeat(254),
		email: generateUniqueEmail(),
		password: 'b'.repeat(50),
	},
];

export const generateInvalidUserData = () => {
	const baseUser = generateValidUser();
	return [
		{
			...baseUser,
			name: undefined,
			expectedStatus: USER_TEST_CONSTANTS.HTTP_STATUS.BAD_REQUEST,
			expectedError: USER_TEST_CONSTANTS.MESSAGES.ERROR.MISSING_FIELD,
		},
		{
			...baseUser,
			email: undefined,
			expectedStatus: USER_TEST_CONSTANTS.HTTP_STATUS.BAD_REQUEST,
			expectedError: USER_TEST_CONSTANTS.MESSAGES.ERROR.MISSING_FIELD,
		},
		{
			...baseUser,
			password: undefined,
			expectedStatus: USER_TEST_CONSTANTS.HTTP_STATUS.BAD_REQUEST,
			expectedError: USER_TEST_CONSTANTS.MESSAGES.ERROR.MISSING_FIELD,
		},
		{
			...baseUser,
			email: 'invalid-email',
			expectedStatus: USER_TEST_CONSTANTS.HTTP_STATUS.BAD_REQUEST,
			expectedError: USER_TEST_CONSTANTS.MESSAGES.ERROR.INVALID_EMAIL,
		},
		{
			...baseUser,
			password: '123',
			expectedStatus: USER_TEST_CONSTANTS.HTTP_STATUS.BAD_REQUEST,
			expectedError: USER_TEST_CONSTANTS.MESSAGES.ERROR.PASSWORD_TOO_SHORT,
		},
		{
			...baseUser,
			name: '',
			expectedStatus: USER_TEST_CONSTANTS.HTTP_STATUS.BAD_REQUEST,
			expectedError: USER_TEST_CONSTANTS.MESSAGES.ERROR.NAME_TOO_SHORT,
		},
		{
			...baseUser,
			name: 'A'.repeat(256),
			expectedStatus: USER_TEST_CONSTANTS.HTTP_STATUS.BAD_REQUEST,
			expectedError: USER_TEST_CONSTANTS.MESSAGES.ERROR.NAME_TOO_LONG,
		},
	];
};

export const generateMultipleUsers = (count: number): CreateUserRequest[] =>
	Array.from({ length: count }, () => generateValidUser());

export const generateUniqueEmail = (): string => {
	const timestamp = Date.now();
	const randomString = faker.string.alphanumeric(8);
	return `test-${timestamp}-${randomString}@example.com`;
};

export const generateUserWithCharacteristics = (
	overrides: Partial<CreateUserRequest> = {}
): CreateUserRequest => ({
	...generateValidUser(),
	...overrides,
});

export const generateValidUser = (): CreateUserRequest => ({
	name: faker.person.fullName(),
	email: faker.internet.email().toLowerCase(),
	password: faker.internet.password({ length: 12 }),
});
