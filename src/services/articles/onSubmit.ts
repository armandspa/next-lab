// Type
interface ArticleResponse {
	data: {
		id: number;
		title: string;
		content: string;
		published: boolean;
		username: string;
		date: string;
	};
}

interface ErrorResponse {
	data?: string;
	error?: string;
}

export async function onSubmit(
	e: React.SubmitEvent<HTMLFormElement>,
	title: string,
	content: string,
	images: string[],
) {
	e.preventDefault();

	let data: ArticleResponse | ErrorResponse | null = null;
	let error: string;
	try {
		const token = localStorage.getItem("token");
		const apiResponse = await fetch("/api/articles", {
			method: "POST",
			body: JSON.stringify({
				title: title,
				content: content,
				images: images,
			}),
			headers: {
				"Content-Type": "application/json",
				Authorization: `${token}`,
			},
		});

		return (data = await apiResponse.json());
	} catch (err) {
		return { err };
	} finally {
		return { data };
	}
}
