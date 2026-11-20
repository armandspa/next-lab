import { prisma } from "@/lib/prisma";

type Delete =
	| {
			success: true;
			status: number;
			data: {
				id: number;
				name: string;
				username: string;
				email: string;
			};
	  }
	| { success: false; status: number; error: string };

const deleteUser = async (id: string): Promise<Delete> => {
	// Implement your delete logic here, e.g., call a database service to delete the user by ID
	if (id !== undefined && (!/^\d+$/.test(id) || Number(id) <= 0)) {
		// console.error("Invalid ID format:", id);
		return {
			success: false,
			status: 400,
			error: "Invalid ID format",
		};
	}

	const numberId = Number(id);
	// Example: await database.deleteUserById(id);
	const role = await prisma.user.findFirst({
		where: { id: numberId },
		select: { role: true },
	});

	if (!role) {
		return {
			status: 404,
			success: false,
			error: "User not found",
		};
	}

	if (role?.role === "admin") {
		return {
			status: 403,
			success: false,
			error: "Cannot delete an admin user",
		};
	}

	const user = await prisma.user.delete({
		where: { id: numberId },
		select: { id: true, name: true, username: true, email: true },
	});

	return {
		success: true,
		status: 200,
		data: {
			id: user.id,
			name: user.name,
			username: user.username,
			email: user.email,
		},
	};
};

export { deleteUser };
