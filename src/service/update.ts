import { prisma } from "@/lib/prisma";

type UpdateResult =
	| {
			success: true;
			data: {
				id: number;
				name: string;
				username: string;
				email: string;
				token: string;
			};
	  }
	| { success: false; error: string };

interface AuthResult {
	data: {
		id: number;
		name: string;
	};
}

const update = async (
	authResult: AuthResult,
	data: { name: string },
): Promise<UpdateResult> => {
	const id = authResult.data.id;
	const name = data.name ? data.name : authResult.data.name;
	const user = await prisma.user.update({
		where: { id },
		data: { name },
		select: {
			id: true,
			name: true,
		},
	});

	return { success: true, data: user } as UpdateResult;
};

export { update };
