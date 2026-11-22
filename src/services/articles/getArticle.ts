import { prisma } from "@/lib/prisma";

type Data =
	| {
			success: true;
			status: number;
			data: {
				id: number;
				title: string;
				contentArticle: string;
				date: Date;
				published: boolean;
			}[];
	  }
	| { success: false; status: number; error: string };

const getArticle = async ({
	username,
}: {
	username: string;
}): Promise<Data> => {
	const articles = await prisma.article.findMany({
		where: {
			username: username,
		},
		orderBy: {
			date: "desc", // opsional: urutkan dari terbaru
		},
		select: {
			id: true,
			title: true,
			content: true,
			date: true,
			published: true,
		},
	});
	if (!articles) {
		return {
			success: false,
			status: 404,
			error: "Not Found",
		};
	}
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

export { getArticle };
