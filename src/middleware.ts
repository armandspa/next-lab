// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authorize } from "./backends/auth/authorization";

export async function middleware(req: NextRequest) {
	const requestHeaders = new Headers(req.headers);

	const token = req.headers.get("authorization");

	const session = await authorize({ token: token as string });
	// / Kirim data session ke API berikutnya
	requestHeaders.set("x-user", JSON.stringify(session));
	return NextResponse.next({
		request: { headers: requestHeaders },
	});
}

export const config = {
	matcher: ["/api/:path*"], // Sesuaikan dengan jalur yang perlu diintersepsi
};
