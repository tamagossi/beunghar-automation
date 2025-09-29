export interface CreateUserRequest {
	name: string;
	email: string;
	password: string;
}

export interface UserResponse {
	id: string;
	name: string;
	email: string;
	status: 'active' | 'inactive' | 'pending';
	created_at: string;
	updated_at: string;
}
