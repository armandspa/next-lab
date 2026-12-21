// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
	const requestHeaders = new Headers(req.headers);
	
	const token = req.headers.get("authorization");

    if (!token) {
        console.log('not')
    }
	
	return NextResponse.next({
		request: { headers: requestHeaders },
	});
}

export const config = {
	matcher: ["/api/:path*"], // Sesuaikan dengan jalur yang perlu diintersepsi
};
