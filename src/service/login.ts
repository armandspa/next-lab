import { prisma } from "@/lib/prisma";
import bycrypt from "bcrypt";

type LoginResult =
	| { success: true; data: { id: number; name: string; email: string } }
	| { success: false; error: string };

export async function login({
	email,
	password,
}: {
	email: string;
	password: string;
}): Promise<LoginResult> {
	// check if user already exists
	const user = await prisma.user.findUnique({
        where: {
            email,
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
    
	return {
		success: true,
		data: { id: user.id, name: user.name, email: user.email },
	};
}
