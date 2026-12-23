import { prisma } from "@/backends/lib/prisma";
import { GetResponse } from "@/backends/types/user-response"

const get = async ({
	role,
	id,
	limit,
	offset,
}: {
	role: string;
	id?: string;
	limit?: string;
	offset?: string;
}): Promise<GetResponse> => {
	if (role !== process.env.ROLE_ADMIN) {
		return { success: false, error: "Forbidden: admins only", status: 403 };
	}

	if (id !== undefined && (!/^\d+$/.test(id) || Number(id) <= 0)) {
		return {
			success: false,
			error: "Invalid ID format",
			status: 400,
		};
	}

	if (limit !== undefined && (!/^\d+$/.test(limit))) {
		return {
			success: false,
			error: "Invalid ID format",
			status: 400,
		};
	}

	if (offset !== undefined && (!/^\d+$/.test(offset))) {
		return {
			success: false,
			error: "Invalid ID format",
			status: 400,
		};
	}
	const users = await prisma.user.findMany({
		where: id ? { id: parseInt(id) } : undefined,
		take: limit ? Number(limit) : undefined,
		skip: offset ? Number(offset) : undefined,
		select: {
			id: true,
			name: true,
			username: true,
			email: true,
			date: true
		},
	});

	return { success: true,status: 200, data: users};
};

export { get };
