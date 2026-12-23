import { prisma } from "@/backends/lib/prisma";
import { validateUpdate } from "@/backends/validations/article-validation";
import { ArticleUpdateResponse } from "@/backends/types/article-response";

export const update = async ({
	id,
	username,
	title,
	content,
}: {
	id: string;
	username: string;
	title: string;
	content: string;
}): Promise<ArticleUpdateResponse> => {

	const userArticle = await prisma.article.findFirst({
		where: {
			id : Number(id)
		}, select: {
			username: true
		}
	})

	if (userArticle?.username !== username) {
		return {
			success: false,
			status: 400,
			error: "forbbiden"
		}
	}

	const { error, value } = await validateUpdate({
		title,
		content,
	});

	if (error) {
		return {
			success: false,
			status: 400,
			error: error.details[0].message,
		};
	}

	const article = await prisma.article.update({
		where: {
			id: Number(id),
		},
		data: {
			title: value.title,
			content: value.content,
	
		},
	});

	return {
		success: true,
		status: 201,
		data: article
	}
};
