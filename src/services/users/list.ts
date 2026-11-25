import { prisma } from "@/lib/prisma";
import { UserResponse } from "@/types/user-response"

type ListResult =
	| {
			success: true;
			data: {
				id: number;
				name: string;
				username: string;
				email: string;
			}[];
			status: number;
	  }
	| { success: false; error: string; status: number };

const list = async ({
	role,
	id,
	limit,
	offset,
}: {
	role: string;
	id?: string;
	limit?: string;
	offset?: string;
}): Promise<UserResponse> => {
	if (role !== process.env.ROLE_ADMIN) {
		return { success: false, error: "forbidden: admins only", status: 403 };
	}

	if (id !== undefined && (!/^\d+$/.test(id) || Number(id) <= 0)) {
		return {
			success: false,
			error: "invalid ID format",
			status: 400,
		};
	}

	if (limit !== undefined && (!/^\d+$/.test(limit))) {
		return {
			success: false,
			error: "invalid ID format",
			status: 400,
		};
	}

	if (offset !== undefined && (!/^\d+$/.test(offset))) {
		return {
			success: false,
			error: "invalid ID format",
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
		},
	});

	return { success: true, data: users, status: 200 } as UserResponse;
};

export { list };
