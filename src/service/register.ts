import { prisma } from "@/lib/prisma";
import bycrypt from "bcrypt";

type RegisterResult =
	| { success: true; data: { id: number; name: string; email: string } }
	| { success: false; error: string };

export async function register({
	name,
	email,
	password,
}: {
	name: string;
	email: string;
	password: string;
}): Promise<RegisterResult> {
	// check if user already exists
	const userExist = await prisma.user.findFirst({
		where: {
			name: name,
		},
	});

	const emailExist = await prisma.user.findUnique({
		where: {
			email: email,
		},
	});

	if (userExist) {
		console.log("User already exists.");
		return { success: false, error: "User already exists" };
	}

	if (emailExist) {
		console.log("Email already exists.");
		return { success: false, error: "Email already exists" };
	}

	// hash password
	const hashedPassword = await bycrypt.hash(password, 10);

	// create user
	const user = await prisma.user.create({
		data: {
			name,
			email,
			password: hashedPassword,
		},
	});

	return {
		success: true,
		data: { id: user.id, name: user.name, email: user.email },
	};
}
