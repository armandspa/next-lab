import { ReactElement, useEffect, useState } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import type { NextPageWithLayout } from "../../../_app";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { queryObjects } from "node:v8";

const Editor = dynamic(() => import("@/components/editor/lexical/Editor"), {
	ssr: false,
	loading: () => <p>Memuat editor...</p>,
});

const Edit: NextPageWithLayout = () => {
	const [title, setTitle] = useState("");
	// const [content, setContent] = useState("");
	// const [images, setImages] = useState<string[]>([]);
	const [flash, setFlash] = useState("");
	const [loading, setLoading] = useState(false);
	const [status, setStatus] = useState(false);
	const [initialContent, setInitialContent] = useState("");
	const [content, setContent] = useState("");
	const [images, setImages] = useState<string[]>([]);
	const [articleLoaded, setArticleLoaded] = useState(false);

	const router = useRouter();

	const { id } = router.query;

	async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		setFlash("");
		setLoading(true);
		e.preventDefault();
		// Tipe response sukses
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

		// Tipe response error
		interface ErrorResponse {
			data?: string;
			error?: string;
		}

		let data: ArticleResponse | ErrorResponse | null = null;

		try {
			const token = localStorage.getItem("token");
			const response = await fetch(`/api/articles?id=${id}`, {
				method: "PATCH",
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

			console.log(await response.json());

			return (data = await response.json());
		} catch (err) {
			console.log(err);
		} finally {
			setTimeout(() => {
				setLoading(false);
				if (data && "error" in data) {
					return router.reload();
				}

				if (data && "data" in data && typeof data.data === "string") {
					setStatus(false);
					return setFlash("article failed to be created");
					// return setFlash(data.data);
				} else {
					setStatus(true);
					setFlash("article successfully created");
				}
			}, 2000);
		}
	}

	useEffect(() => {
		if (!router.isReady || !id) return;

		async function main() {
			try {
				const response = await fetch(`/api/articles?id=${id}`);
				const article = await response.json();

				if (!response.ok) {
					throw new Error("Gagal mengambil artikel");
				}

				const data = article.data[0];

				setTitle(data.title);
				setInitialContent(data.content);
				setContent(data.content);
				setArticleLoaded(true);
			} catch (err) {
				console.error(err);
			}
		}

		main();
	}, [router.isReady, id]);

	console.log(content);

	return (
		<>
			<div className="min-h-screen w-full rounded-lg border border-slate-200 border-t-4 border-t-[#4e73df] bg-white p-6 shadow-sm sm:p-8">
				{/* Header */}
				<div className="mb-8 border-b border-slate-200 pb-5">
					<h1 className="text-xl font-bold tracking-wide text-slate-800">
						Edit Artikel
					</h1>
					<p className="mt-1 text-sm text-slate-500">
						Edit and publish an Article
					</p>
				</div>

				<form className="space-y-6" onSubmit={onSubmit}>
					{/* Title */}
					<div>
						<label
							htmlFor="title"
							className="mb-2 block text-sm font-bold text-slate-700"
						>
							Title
						</label>

						<input
							type="text"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="Masukkan judul artikel"
							className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#bac8f3] focus:ring-2 focus:ring-[#4e73df]/20"
						/>
					</div>

					{/* Content */}
					<div>
						<label
							htmlFor="content"
							className="mb-2 block text-sm font-bold text-slate-700"
						>
							Content
						</label>

						<div className="overflow-hidden rounded-md border border-slate-200">
							{/* <Editor
								initialContent={content}
								onChange={(content, images) => {
									setContent(content);
									setImages(images);
								}}
							/> */}
							{articleLoaded && (
								<Editor
									initialContent={initialContent}
									onChange={(content, images) => {
										setContent(content);
										setImages(images);
									}}
								/>
							)}
						</div>
					</div>

					{/* Submit */}
					<div className="flex justify-end  pt-6">
						<button
							type="submit"
							disabled={loading}
							className="flex items-center justify-center gap-2 rounded-md bg-[#4e73df] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#2e59d9] hover:shadow-md  disabled:opacity-60"
						>
							{loading ? (
								<>
									<span className="size-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
									<span>Publishing...</span>
								</>
							) : (
								<span>Publish</span>
							)}
						</button>
					</div>
				</form>
			</div>
		</>
	);
};

Edit.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Edit;
