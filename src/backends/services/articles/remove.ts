import { prisma } from "@/backends/lib/prisma";
import type { ArticleDeleteResponse } from "@/backends/types/article-response";

interface ListParams {
	id: string;
    username: string;
}

export const remove = async ({
	id, username
}: ListParams): Promise<ArticleDeleteResponse> => {
	if (id !== undefined && (!/^\d+$/.test(id) || Number(id) <= 0)) {
		return {
			success: false,
			error: "invalid ID format",
			status: 400,
		};
	}

	const existingArticle = await prisma.article.findUnique({
		where: { id: Number(id), username: username },
	});

	if (!existingArticle) {
		return {
            success: false,
            status: 200,
            error: 'article not found'
        }
	}

	const article = await prisma.article.delete({
		where: {
			id: Number(id),
		},
		select: {
			id: true,
			username: true,
			title: true,
		},
	});

	return {
		success: true,
		status: 200,
		data: article,
	};
};
