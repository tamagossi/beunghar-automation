export const USER_VALIDATION = {
	NAME: {
		MIN_LENGTH: 2,
		MAX_LENGTH: 255,
	},
	PASSWORD: {
		MIN_LENGTH: 8,
	},
	EMAIL: {
		REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
	},
	STATUS: {
		DEFAULT: 'active',
		VALID_VALUES: ['active', 'inactive', 'pending'] as const,
	},
} as const;

export type UserStatus = (typeof USER_VALIDATION.STATUS.VALID_VALUES)[number];
