import { prisma } from "@/backends/lib/prisma";
import { validateUpdate } from "@/backends/validations/article-validation";
import { ArticleUpdateResponse } from "@/backends/types/article-response";
import { moveTempImagesInContent } from "@/backends/lib/move-images";
import deleteImages from "@/backends/lib/delete-images";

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
			id: Number(id),
		},
		select: {
			username: true,
			images: true,
		},
	});

	if (userArticle?.username !== username) {
		return {
			success: false,
			status: 400,
			error: "forbbiden",
		};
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

	const {
		content: finalContent,
		moved,
		images,
	} = await moveTempImagesInContent(content);

	const rawImages = userArticle.images;

	if (Array.isArray(rawImages)) {
		const oldImages: string[] = rawImages.filter(
			(x): x is string => typeof x === "string",
		);

		const newSet = new Set(images);
		const removed = oldImages.filter((img) => !newSet.has(img));

		await deleteImages(removed);
	}

	const article = await prisma.article.update({
		where: {
			id: Number(id),
		},
		data: {
			title: value.title,
			content: finalContent,
			images: images,
		},
	});

	return {
		success: true,
		status: 201,
		data: article,
	};
};
