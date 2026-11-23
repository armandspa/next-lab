// src/services/article.ts
import { prisma } from "@/lib/prisma";
import type { ArticleListResponse } from "@/types/article-response";

const NUMERIC_RE = /^\d+$/;

interface ListParams {
	username?: string;
	limit?: string;
	offset?: string;
}

const list = async ({
	username,
	limit,
	offset,
}: ListParams): Promise<ArticleListResponse> => {
	// validasi limit
	if (limit !== undefined && !NUMERIC_RE.test(limit)) {
		return { success: false, status: 400, error: "Invalid limit format" };
	}

	// validasi offset
	if (offset !== undefined && !NUMERIC_RE.test(offset)) {
		return { success: false, status: 400, error: "Invalid offset format" };
	}

	// parse ke number (default: limit 10, offset 0)
	const take = limit !== undefined ? Number(limit) : 10;
	const skip = offset !== undefined ? Number(offset) : 0;

	// batas maksimal limit untuk cegah abuse
	const MAX_LIMIT = 100;
	if (take > MAX_LIMIT) {
		return {
			success: false,
			status: 400,
			error: `Limit cannot exceed ${MAX_LIMIT}`,
		};
	}

	const articles = await prisma.article.findMany({
		where: username ? { username } : undefined,
		take,
		skip,
		orderBy: { date: "desc" },
		select: {
			id: true,
			title: true,
			content: true,
			date: true,
			published: true,
		},
	});

	return {
		success: true,
		status: 200,
		data: articles.map((a) => ({
			id: a.id,
			title: a.title,
			contentArticle: a.content,
			date: a.date,
			published: a.published,
		})),
	};
};

export { list };
