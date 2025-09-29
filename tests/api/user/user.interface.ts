export interface CreateUserRequest {
	name: string;
	email: string;
	password: string;
}

export interface UserResponse {
	id: string;
	name: string;
	email: string;
	is_pro_user: boolean;
	created_at: string;
	updated_at: string;
}
