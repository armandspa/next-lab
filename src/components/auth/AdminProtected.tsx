import { useEffect } from "react";
import { useRouter } from "next/router";
import { Authorization } from "./Authorization";

type Props = {
	role: string | null;
	children: React.ReactNode;
};

export default function AdminProtected({ role, children }: Props) {
	const router = useRouter();

   

	useEffect(() => {
		if (role && role !== "ADMIN") {
			router.replace("/dashboard");
		}
	}, [role, router]);

	if (role !== "ADMIN") {
		return null;
	}

	return <>{children}</>;
}
