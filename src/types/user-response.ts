import { ApiResponse } from "./api-response";

interface User {
	id?: number;
	name?: string;
	username?: string;
	email?: string;
	date: Date;
	token?: string;
	password?: string;
	accessToken?: string;
}

// register
interface Register {
	id: number;
	name: string;
	username: string;
	email: string;
	date: Date;
}

// login
interface Login {
	accessToken: string;
}

// update
interface Update {
	id: number;
	name: string;
}

// delete
interface Delete {
	id: number;
	name: string;
	username: string;
	email: string;
}

export type UserResponse = ApiResponse<User>;

export type RegisterResponse = ApiResponse<Register>;
export type LoginResponse = ApiResponse<Login>;
export type UpdateResponse = ApiResponse<Update>
export type DeleteResponse = ApiResponse<Delete>
