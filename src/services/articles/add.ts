import { prisma } from "@/lib/prisma";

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
	const article = await prisma.article.create({
		data: {
			title: title,
			content: content,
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
