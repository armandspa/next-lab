// src/types/api.ts
import { ApiResponse } from "./api-response";

interface Add {
	id: number;
	title: string;
	content: string;
	date: Date;
	published: boolean;
	username: string;
}

 interface Get {
	id: number;
	title: string;
	date: Date;
	published: boolean;
	username: string;
 }

 interface Update {
	id: number;
	title: string;
	content: string;
	date: Date;
	published: boolean;
	username: string;
}
export type ArticleAddResponse = ApiResponse<Add>;
export type ArticleListResponse = ApiResponse<Get[]>
export type ArticleUpdateResponse = ApiResponse<Update>