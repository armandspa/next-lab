// npm packages
import bycrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { prisma } from "@/backends/lib/prisma";
import { validateLogin } from "@/backends/validations/user-validation";
import { LoginResponse } from "@/backends/types/user-response";

export async function login({
	email,
	password,
}: {
	email: string;
	password: string;
}): Promise<LoginResponse> {
	const { error, value } = await validateLogin({
		email,
		password,
	});

	if (error) {
		return {
			success: false,
			status: 422, // 422 Unprocessable Conten
			error: error.details[0].message,
		};
	}

	// check if user already exists
	const user = await prisma.user.findUnique({
		where: {
			email: value.email,
		},
	});

	if (!user) {
		return {
			success: false,
			status: 404,
			error: "Account is unavailable",
		};
	}

	// check if password is correct
	const isPasswordCorrect = await bycrypt.compare(password, user.password);
	if (!isPasswordCorrect) {
		return {
			success: false,
			status: 401,
			error: "Invalid password",
		};
	}

	const { id, name, role, username } = user;
	const accessKey = process.env.ACCESS_TOKEN_SECRET;
	const accessToken = jwt.sign({ id, role, name, username }, accessKey, {
		expiresIn: process.env.ACCESS_TIMEOUT,
	});
	await prisma.user.update({
		where: {
			id: user.id,
		},
		data: {
			token: accessToken,
		},
	});

	return {
		success: true,
		status: 200,
		data: { access_token : accessToken },
	};
}
