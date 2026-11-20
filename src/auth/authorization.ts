import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

type AuthorizeResult =
	| {
			success: true;
			data: {
				id: number;
				name: string;
				username: string;
				email?: string;
				token?: string;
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

	try {
		interface JwtPayload {
			id: number;
			role: string;
			name: string;
			username: string;
		}
		const user = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET) as JwtPayload;
		// console.log('mulai')
		// console.log(user,'ini jwt result')
		return {
			success: true,
			data: {
				id: user.id,
				name: user.name,
				role: user.role,
				username: user.username
			},
		};
	} catch (err) {
		// console.log(err);
		return {
			success: false,
			error: "token expired",
		};
	}

	// const user = await prisma.user.findFirst({
	// 	where: {
	// 		token: token,
	// 	},
	// 	select: {
	// 		id: true,
	// 		name: true,
	// 		username: true,
	// 		email: true,
	// 		token: true,
	// 		role: true,
	// 	},
	// });

	// if (!user) {
	// 	console.log("User not found for token:", token);
	// 	return { success: false, error: "User not found" };
	// }

	// return user
	// 	? { success: true, data: user }
	// 	: { success: false, error: "User not found" };
}
