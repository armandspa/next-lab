import { prisma } from "@/backends/lib/prisma";
import { validateAdd } from "@/backends/validations/article-validation";
import { ArticleAddResponse } from "@/backends/types/article-response";
import { moveTempImagesInContent } from "@/backends/lib/move-file";

const create = async ({
	username,
	title,
	content,
}: {
	username: string;
	title: string;
	content: string;
}): Promise<ArticleAddResponse> => {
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

	const existingArticle = await prisma.article.findFirst({
		where: {
			title: title,
		},
	});

	if (existingArticle) {
		return {
			success: false,
			status: 309,
			error: "article exist",
		};
	}

	const { content: finalContent } = await moveTempImagesInContent(content);
	console.log('--------------------------------------------------------')
	console.log(content);
	console.log('--------------------------------------------------------')
	console.log(value.content)
	// let finalThumbnail = thumbnail;
	// if (thumbnail?.startsWith("/uploads/temp/")) {
	// 	finalThumbnail = await moveTempToArticles(thumbnail.split("/").pop());
	// }


	const article = await prisma.article.create({
		data: {
			title: value.title,
			content: finalContent,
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

export { create };
