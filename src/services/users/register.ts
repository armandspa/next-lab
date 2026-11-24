import { prisma } from "@/lib/prisma";
import bycrypt from "bcrypt";
import { validateRegister } from "@/validations/user-validation";
import type { UserResponse } from "@/types/user-response";

// type Register =
// 	| {
// 			success: true;
// 			status: number;
// 			data: {
// 				id: number;
// 				name: string;
// 				username: string;
// 				email: string;
// 				date: Date;
// 			};
// 	  }
// 	| { success: false; status: number; error: string };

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
}): Promise<UserResponse> {

	const { error, value } = await validateRegister({
			name,
			username,
			email,
			password,
		});
		
		if (error) {
			// return res.status(400).json({ error: error.details[0].message });
		}

	// check if user and email already exists
	const userExist = await prisma.user.findUnique({
		where: {
			username: value.username,
		},
	});

	const emailExist = await prisma.user.findUnique({
		where: {
			email: value.email,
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
	const hashedPassword = await bycrypt.hash(value.password, 10);

	// create user
	const user = await prisma.user.create({
		data: {
			name : value.name,
			username: value.username,
			email: value.email,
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
