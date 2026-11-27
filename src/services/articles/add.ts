import { prisma } from "@/lib/prisma";
import { validateAdd } from "@/validations/article-validation";
import { ArticleListResponse } from "@/types/article-response";

const add = async ({
	username,
	title,
	content,
}: {
	username: string;
	title: string;
	content: string;
}): Promise<ArticleListResponse> => {
	const { error, value } = await validateAdd({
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

	const article = await prisma.article.create({
		data: {
			title: value.title,
			content: value.content,
			username: username,
		},
		select: {
			id: true,
			title: true,
			content: true,
			username: true,
			date: true,
			published: true,
		},
	});

	return {
		success: true,
		status: 201,
		data: article,
	};
};

export { add };
