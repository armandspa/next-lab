// src/types/api.ts
import { ApiResponse } from "./api-response";

export interface User {
	id?: number;
	name?: string;
	username?: string;
	email?: string;
	date?: Date;
	token?: string;
	password?: string;
	accessToken?: string;
}

export type UserResponse = ApiResponse<User>;
