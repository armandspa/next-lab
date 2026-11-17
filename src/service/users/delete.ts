import { prisma } from "@/lib/prisma";

type DeleteResult =
	| {
			success: true;
			data: {
				id: number;
				name: string;
				username: string;
				email: string;
			};
			status : number;
	  }
	| { success: false; error: string; status: number };

const deleteUser = async (id: string): Promise<DeleteResult> => {
	// Implement your delete logic here, e.g., call a database service to delete the user by ID
	// console.log(`Deleting user with ID: ${id}`);
	if (id !== undefined && (!/^\d+$/.test(id) || Number(id) <= 0)) {
		// console.error("Invalid ID format:", id);
		return {
			success: false,
			error: "Invalid ID format",
			status: 400,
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
			success: false,
			error: "User not found",
			status: 404,
		};
	}

	if (role?.role === "admin") {
		return {
			success: false,
			error: "Cannot delete an admin user",
			status: 403,
		};
	}

	const deletedUser = await prisma.user.delete({
		where: { id: numberId },
		select: { id: true, name: true, username: true, email: true },
	});

	// console.log(deletedUser);

	return {
		success: true,
		data: {
			id: deletedUser.id,
			name: deletedUser.name,
			username: deletedUser.username,
			email: deletedUser.email,
		},
		status: 200,
	};

	// Example: await database.deleteUserById(id);
};

export { deleteUser };
