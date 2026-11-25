// src/types/api.ts
import { ApiResponse } from "./api-response";

interface Article {
	id?: number;
	title?: string;
	contentArticle?: string;
	date?: Date;
	published?: boolean;
}

export type ArticleListResponse = ApiResponse<Article[]>;