import { prisma } from "@/lib/prisma";
import { DeleteResponse } from "@/types/user-response";

const deleteUser = async (id: string): Promise<DeleteResponse> => {
	// Implement your delete logic here, e.g., call a database service to delete the user by ID
	if (id !== undefined && (!/^\d+$/.test(id) || Number(id) <= 0)) {
		// console.error("Invalid ID format:", id);
		return {
			success: false,
			status: 400,
			error: "invalid ID format",
		};
	}

	const numberId = Number(id);
	const userResult = await prisma.user.findFirst({
		where: { id: numberId },
		select: { role: true, username: true },
	});

	if (!userResult) {
		return {
			status: 404,
			success: false,
			error: "user not found",
		};
	}

	if (userResult?.role === process.env.ROLE_ADMIN) {
		return {
			status: 403,
			success: false,
			error: "cannot delete an admin user",
		};
	}

	const countArticle = await prisma.article.count({
		where: {
			username: userResult.username,
		},
	});

	if (countArticle > 0) {
		return {
			success: false,
			status: 400,
			error: `user still has ${countArticle} article(s) and cannot be deleted`,
		};
	}

	const user = await prisma.user.delete({
		where: { id: numberId },
		select: { id: true, name: true, username: true, email: true },
	});

	return {
		success: true,
		status: 200,
		data: user,
	};
};

export { deleteUser };
