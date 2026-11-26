import { prisma } from "@/lib/prisma";
import { validateUpdate } from "@/validations/user-validation";
import { UpdateResponse } from "@/types/user-response";

interface AuthResult {
	data: {
		id: number;
		name: string;
	};
}

const update = async (
	authResult: AuthResult,
	data: { name: string },
): Promise<UpdateResponse> => {
	const id = authResult.data.id;

	// if (authResult.data.name == data.name) {
	// 	console.log('ok')
	// 	return {
	// 		success: false,
	// 		status: 409,
	// 		error: 'name already exists'
	// 	}
	// }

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

	return { success: true, status: 201, data: user };
};

export { update };
