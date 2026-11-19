import { prisma } from "@/lib/prisma";
import bycrypt from "bcrypt";
// import { v4 as uuidv4 } from "uuid";

type Register =
	| {
			success: true;
			status: number;
			data: {
				id: number;
				name: string;
				username: string;
				email: string;
				date: Date;
			};
	  }
	| { success: false; status: number; error: string };

export async function register({
	name,
	username,
	email,
	password,
}: {
	name: string;
	username: string;
	email: string;
	password: string;
}): Promise<Register> {
	// check if user and email already exists
	const userExist = await prisma.user.findUnique({
		where: {
			username: username,
		},
	});

	const emailExist = await prisma.user.findUnique({
		where: {
			email: email,
		},
	});

	if (userExist) {
		console.log("User already exists.");
		return { success: false, status: 409, error: "User already exists" };
	}

	if (emailExist) {
		console.log("Email already exists.");
		return { success: false, status: 409, error: "Email already exists" };
	}

	// hash password
	const hashedPassword = await bycrypt.hash(password, 10);

	// create user
	const user = await prisma.user.create({
		data: {
			name,
			username,
			email,
			password: hashedPassword,
			
		},
		select: {
			id: true,
			username: true,
			name: true,
			email: true,
			date: true,
		},
	});

	// return user data
	return {
		success: true,
		status: 201,
		data: {
			id: user.id,
			name: user.name,
			username: user.username,
			email: user.email,
			date: user.date,
		},
	};
}
