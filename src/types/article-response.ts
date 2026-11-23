// src/types/api.ts
import { ApiResponse } from "./api-response";

export interface Article {
	id: number;
	title: string;
	contentArticle: string;
	date: Date;
	published: boolean;
}

export type ArticleListResponse = ApiResponse<Article[]>;