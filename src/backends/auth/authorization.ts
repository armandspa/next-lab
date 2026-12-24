import { jwtVerify, errors } from "jose";
import { Authorization } from "@/backends/types/Authorization";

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

		const secret = process.env.ACCESS_TOKEN_SECRET;

		if (!secret) {
			throw new Error("ACCESS_TOKEN_SECRET is missing");
		}

		const secretKey = new TextEncoder().encode(secret);

		const { payload } = await jwtVerify(token, secretKey);

		const user = payload as unknown as JwtPayload;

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
		// console.error("JWT ERROR:", err);

		if (err instanceof errors.JWTExpired) {
			console.warn("Token expired");
		} else {
			console.error("JWT ERROR:", err);
		}

		return {
			success: false,
			error:
				err instanceof Error &&
				err.message === "ACCESS_TOKEN_SECRET is missing"
					? "Server configuration error"
					: "Invalid or expired token",
		};
	}
}
