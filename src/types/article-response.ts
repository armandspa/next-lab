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
	content?: string;
 }

 interface Update {
	id: number;
	title: string;
	content: string;
	date: Date;
	published: boolean;
	username: string;
}

 interface Delete {
	id: number;
	title: string;
	username: string;
}

export type ArticleDeleteResponse = ApiResponse<Delete>
export type ArticleAddResponse = ApiResponse<Add>;
export type ArticleListResponse = ApiResponse<Get[]>
export type ArticleUpdateResponse = ApiResponse<Update>