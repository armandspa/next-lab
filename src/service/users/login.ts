import { prisma } from "@/lib/prisma";
import bycrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import jwt from "jsonwebtoken";
import { validateLogin } from "../../validations/user-validation";

type LoginResult =
	| { success: true; data: { token: string } }
	| { success: false; error: string };

export async function login({
	email,
	password,
}: {
	email: string;
	password: string;
}): Promise<LoginResult> {
	const { error, value } = await validateLogin({
		email,
		password,
	});

	if (error) {
		return {
			success: false,
			error: error.details[0].message,
		};
	}

	console.log("penanda");

	// check if user already exists
	const user = await prisma.user.findUnique({
		where: {
			email: value.email,
		},
	});

	if (!user) {
		return {
			success: false,
			error: "User not found",
		};
	}

	// check if password is correct
	const isPasswordCorrect = await bycrypt.compare(password, user.password);
	if (!isPasswordCorrect) {
		return {
			success: false,
			error: "Invalid password",
		};
	}

	// const token = uuidv4().toLocaleLowerCase();

	const id = user.id;
	const role = user.role;
	const name = user.name;
	const token = jwt.sign({ id, role, name }, "rahasia", { expiresIn: "10m" });
	await prisma.user.update({
		where: {
			id: user.id,
		},
		data: {
			token: token,
		},
	});

	return {
		success: true,
		data: {
			token,
		},
	};
}
