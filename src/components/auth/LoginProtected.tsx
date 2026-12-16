// import { useEffect, useState } from "react";
// import { useRouter } from "next/router";

// import { checkAccess } from "../../helpers/check-access";

// export default function LoginProtected({
// 	children,
// }: {
// 	children: React.ReactNode;
// }) {
// 	const router = useRouter();
// 	const [status, setStatus] = useState(false);

// 	useEffect(() => {
// 		if (!router.isReady) return;

// 		const token = localStorage.getItem("token");

// 		if (token) {
// 			setTimeout(() => {
// 				checkAccess({ token, setStatus });
// 			}, 0);
// 		} else {
// 			setTimeout(() => {
// 				setStatus(false);
// 			}, 0);
// 		}
// 	}, [router]);

// 	if (status === true) {
// 		router.replace("/users/dashboard");
// 	}

// 	if (status === false) {
// 		// router.replace("/users/dashboard");
// 		return <>{children}</>;
// 	}

// 	console.log(status);
// }

import { useEffect, useState } from "react";
import { useRouter } from "next/router";

import { checkAccess } from "../../helpers/check-access";

export default function LoginProtected({
	children,
}: {
	children: React.ReactNode;
}) {
	const router = useRouter();

	// null = checking, false = guest, true = authenticated
	const [status, setStatus] = useState<boolean | null>(null);
	const [user, setUser] = useState<[] | null>(null);

	useEffect(() => {
		if (!router.isReady) return;

		const token = localStorage.getItem("token");

		if (!token) {
			//   setStatus(false);
			function main() {
				setStatus(false);
			} return main();
			
		}

		checkAccess({ token, setStatus, setUser });
	}, [router.isReady]);

	// Redirect jika token valid
	useEffect(() => {
		if (status === true) {
			router.replace("/dashboard");
		}
	}, [status, router]);

	if (status === null || status === true) {
		return null;
	}

	return <>{children}</>;
}
