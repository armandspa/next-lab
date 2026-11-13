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
	  }
	| { success: false; error: string };

const deleteUser = async (id: string): Promise<DeleteResult> => {
	// Implement your delete logic here, e.g., call a database service to delete the user by ID
	// console.log(`Deleting user with ID: ${id}`);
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
		};
	}

	if (role?.role === "admin") {
		return {
			success: false,
			error: "Cannot delete an admin user",
		};
	}

	const deletedUser = await prisma.user.delete({
		where: { id: numberId },
		select: { id: true, name: true, username: true, email: true },
	});

	console.log(deletedUser);

	return {
		success: true,
		data: {
			id: deletedUser.id,
			name: deletedUser.name,
			username: deletedUser.username,
			email: deletedUser.email,
		},
	};

	// Example: await database.deleteUserById(id);
};

export { deleteUser };
