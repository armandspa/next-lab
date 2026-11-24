// src/types/api.ts
import { ApiResponse } from "./api-response";

interface User {
	id: number;
	name: string;
	username: string;
	email: string;
	date: Date;
}

export type UserResponse = ApiResponse<User>;
