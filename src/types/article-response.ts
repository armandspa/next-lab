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

export type ArticleListResponse = ApiResponse<Add>;