import { prisma } from "@/lib/prisma";
import bycrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";

type RegisterResult =
	| {
			success: true;
			data: {
				id: number;
				name: string;
				username: string;
				email: string;
				date: Date;
			};
			status : number;
	  }
	| { success: false; error: string, status: number };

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
}): Promise<RegisterResult> {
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
		return { success: false, error: "User already exists", status : 409 };
	}

	if (emailExist) {
		console.log("Email already exists.");
		return { success: false, error: "Email already exists", status : 409 };
	}

	// hash password
	const hashedPassword = await bycrypt.hash(password, 10);
	const hashedToken: string = uuidv4().toLocaleLowerCase();
	// create user
	const user = await prisma.user.create({
		data: {
			name,
			username,
			email,
			password: hashedPassword,
			token: hashedToken,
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
		data: {
			id: user.id,
			name: user.name,
			username: user.username,
			email: user.email,
			date: user.date,
		},
		status : 201
	};
}
