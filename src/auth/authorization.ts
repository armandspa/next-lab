import { prisma } from "@/lib/prisma";

type AuthorizeResult =
	| {
			success: true;
			data: {
				id: number;
				name: string;
				username: string;
				email: string;
				token: string;
				role: string;
			};
	  }
	| { success: false; error: string };

export async function authorize({
	token,
}: {
	token: string;
}): Promise<AuthorizeResult> {
	if (!token || typeof token !== "string" || token.trim() === "") {
		return { success: false, error: "Token is required" };
	}

	const user = await prisma.user.findFirst({
		where: {
			token: token,
		},
		select: {
			id: true,
			name: true,
			username: true,
			email: true,
			token: true,
			role: true,
		},
	});

	if (!user) {
		console.log("User not found for token:", token);
		return { success: false, error: "User not found" };
	}

	// console.log("User found:", user);
	return user
		? { success: true, data: user }
		: { success: false, error: "User not found" };
}
