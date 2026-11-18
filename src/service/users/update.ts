import { prisma } from "@/lib/prisma";
import { validateUpdate } from "@/validations/user-validation";

type UpdateResult =
	| {
			success: true;
			status: number;
			data: {
				id: number;
				name: string;
			};
	  }
	| { success: false; status: number, error: string };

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

	const { error, value } = await validateUpdate({
		name: data.name,
	});

	if (error) {
		return {
			success: false,
			status: 400,
			error: error.details[0].message,
		};
	}

	const name = value.name ? value.name : authResult.data.name;
	const user = await prisma.user.update({
		where: { id },
		data: { name },
		select: {
			id: true,
			name: true,
		},
	});

	return { success: true,status: 201, data: user }
};

export { update };
