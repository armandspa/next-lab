import { prisma } from "@/lib/prisma";
import { ArticleKeywordsResponse } from "@/types/article-response";

export const keywords = async ({
	title,
}: {
	title?: string;
}): Promise<ArticleKeywordsResponse> => {
	const result = await prisma.article.findMany({
		where: {
			title: {
				search: title,
			},
		},
		select: {
			title: true,
		},
	});

    console.log("result", result);
    

	return {
		success: true,
		status: 200,
		data: result,
	};
};
