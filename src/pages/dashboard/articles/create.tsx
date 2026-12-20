import { ReactElement, useState } from "react";
import type { NextPageWithLayout } from "../../_app";
import dynamic from "next/dynamic";

const Editor = dynamic(() => import("@/components/editor/lexical/Editor"), {
	ssr: false,
	loading: () => <p>Memuat editor...</p>,
});

import DashboardLayout from "@/components/layouts/DashboardLayout";

const Create: NextPageWithLayout = () => {
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const [images, setImages] = useState<string[]>([])
	const [flash, setFlash] = useState("");
	const [loading, setLoading] = useState(false);

	async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		setFlash("");
		setLoading(true);
		e.preventDefault();
		try {
			const token = localStorage.getItem("token");
			const response = await fetch("/api/articles", {
				method: "POST",
				body: JSON.stringify({
					title: title,
					content: content,
				}),
				headers: {
					"Content-Type": "application/json",
					Authorization: `${token}`,
				},
			});
			const data = await response.json();
			if (!response.ok) {
				return setFlash(data.data);
			}
			console.log(data);
			setFlash("success");
		} catch (err) {
			console.log(err);
		} finally {
			setTimeout(() => {
				setLoading(false);
				// setContent("")
				// setTitle("")
			}, 3000);
		}
	}
	console.log(content, images);
	return (
		<>
			{/* flash */}
			{flash && (
				<>
					<div className="fixed right-5 top-5 z-50 flex w-full max-w-sm items-start justify-between gap-3 rounded-lg border border-green-200 bg-white p-4 shadow-lg">
						<div className="flex items-start gap-3">
							<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
								✓
							</div>

							<div>
								{/* <p className="text-sm font-semibold text-gray-900">
									Success!
								</p> */}
								<p className="mt-1 text-sm text-gray-500">
									{flash}
								</p>
							</div>
						</div>

						<button
							type="button"
							onClick={() => setFlash("")}
							className="rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
							aria-label="Close"
						>
							✕
						</button>
					</div>
				</>
			)}

			<div className="w-full min-h-screen p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
				<h1 className="text-2xl font-bold text-gray-800 mb-6">
					Post Artikel
				</h1>

				<form className="space-y-6" onSubmit={onSubmit}>
					<div>
						<label
							htmlFor="title"
							className="block text-sm font-medium text-gray-700 mb-2"
						>
							Title
						</label>
						<input
							type="text"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="Masukkan judul artikel"
							className="w-full px-4 py-3 border border-gray-300 rounded-lg"
						/>
					</div>

					<div>
						<label
							htmlFor="content"
							className="block text-sm font-medium text-gray-700 mb-2"
						>
							Content
						</label>

						<Editor onChange={(content, images) => {
							setContent(content)
							setImages(images)
						}} />
					</div>

					<div className="flex justify-end">
						<button
							type="submit"
							disabled={loading}
							className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-60  transition-all duration-200"
						>
							{loading ? (
								<>
									<span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
									<span>Publishing...</span>
								</>
							) : (
								<span>Publish Article</span>
							)}
						</button>
					</div>
				</form>
			</div>
		</>
	);
};

Create.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Create;
