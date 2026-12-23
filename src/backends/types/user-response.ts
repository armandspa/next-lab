import { ApiResponse } from "./api-response";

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
	access_token: string;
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

// get
interface Get {
	id: number;
	name: string;
	username: string;
	email: string;
	date: Date;
}

export type RegisterResponse = ApiResponse<Register>;
export type LoginResponse = ApiResponse<Login>;
export type UpdateResponse = ApiResponse<Update>
export type DeleteResponse = ApiResponse<Delete>
export type GetResponse = ApiResponse<Get[]>
