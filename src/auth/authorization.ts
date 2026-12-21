import jwt from "jsonwebtoken";
import { Authorization } from "@/types/Authorization";

export async function authorize({
	token,
}: {
	token: string;
}): Promise<Authorization> {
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
		const user = jwt.verify(
			token,
			process.env.ACCESS_TOKEN_SECRET,
		) as JwtPayload;

		return {
			success: true,
			data: {
				id: user.id,
				name: user.name,
				role: user.role,
				username: user.username,
			},
		};
	} catch (err) {
		console.error(err);
		return {
			success: false,
			error: "Token Expired",
		};
	}
}
