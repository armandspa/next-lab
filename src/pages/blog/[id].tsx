import { useRouter } from "next/router";

function ActiveLink() {
	const router = useRouter();
	const { query } = router;
	//   console.log("Current route id:", id)
	console.log("Current route query:", query.id);
	return (
		<div>
			<h1>Active Link Page</h1>
		</div>
	);
}

export default ActiveLink;
