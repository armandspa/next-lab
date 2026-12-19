import { prisma } from "@/lib/prisma";
import { validateAdd } from "@/validations/article-validation";
import { ArticleAddResponse } from "@/types/article-response";
import { moveTempImagesInContent, moveTempToArticles } from "@/lib/moveFile";

const add = async ({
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

	// console.log(error)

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

	console.log(content, "--------------------------");
	// let finalThumbnail = thumbnail;
	// if (thumbnail?.startsWith("/uploads/temp/")) {
	// 	finalThumbnail = await moveTempToArticles(thumbnail.split("/").pop());
	// }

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
