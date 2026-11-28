import { prisma } from "@/lib/prisma";
import { validateAdd } from "@/validations/article-validation";
import { ArticleAddResponse } from "@/types/article-response";

export const update = async ({
	id,
    username,
}: {
	id: string;
	username: string;
}): Promise<void> => {}