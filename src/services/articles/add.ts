import { prisma } from "@/lib/prisma";
import { validateAdd } from "@/validations/article-validation"

type Data =
	| {
			success: true;
			status: number;
			data: {
				id: number;
				title: string;
				contentArticle: string;
				username: string;
				
			};
	  }
	| { success: false; status: number; error: string };

const add = async ({
	username,
	title,
	content,
}: {
	username: string;
	title: string;
	content: string;
}): Promise<Data> => {

	const { error, value } = await validateAdd({
		title,
		content,
	});

	if (error) {
		return {
			success: false,
			status: 400,
			error:  error.details[0].message,
		}
	}

	const article = await prisma.article.create({
		data: {
			title: value.title,
			content: value.content,
			username: username,
		},
		select: {
			id : true,
			title: true,
			content: true,
			username: true,
			date: true,
			published: true
		}
	});

	return {
		success: true,
		status: 201,
		data: {
			id: article.id,
			title: article.title,
			contentArticle: article.content,
			username: article.username,
		},
	};
};

export { add };
