import { ReactElement, useState } from "react";
import type { NextPageWithLayout } from "../../_app";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

const Editor = dynamic(() => import("@/components/editor/lexical/Editor"), {
	ssr: false,
	loading: () => <p>Memuat editor...</p>,
});

import DashboardLayout from "@/components/layouts/DashboardLayout";

const Create: NextPageWithLayout = () => {
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const [images, setImages] = useState<string[]>([]);
	const [flash, setFlash] = useState("");
	const [loading, setLoading] = useState(false);

	const router = useRouter();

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
					return setFlash(data.data);
				} else {
					setFlash("success");
				}
			}, 2000);
		}
	}

	console.log(flash, images);

	return (
		<>
			{/* flash */}
			{flash && (
				<div
					className="fixed inset-0 z-50 flex animate-[autohide_0.3s_ease-in_4s_both] items-center justify-center bg-slate-900/40 p-4 backdrop-blur-md"
					role="dialog"
					aria-modal="true"
					aria-live="polite"
				>
					<div className="relative w-full max-w-sm animate-[popup_0.45s_cubic-bezier(0.34,1.56,0.64,1)_both] overflow-hidden rounded-3xl bg-white p-7 text-center shadow-2xl shadow-emerald-900/20 ring-1 ring-black/5">
						{/* Glow dekoratif */}
						<div className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-emerald-300/40 blur-3xl" />
						<div className="pointer-events-none absolute -bottom-20 -right-16 h-44 w-44 rounded-full bg-teal-200/40 blur-3xl" />

						{/* Tombol tutup */}
						<button
							type="button"
							onClick={() => setFlash("")}
							className="absolute right-3 top-3 rounded-full p-2 text-gray-400 transition-all duration-200 hover:rotate-90 hover:bg-gray-100 hover:text-gray-700 active:scale-90"
							aria-label="Tutup"
						>
							✕
						</button>

						{/* Ikon sukses */}
						<div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center">
							<span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30" />
							<span className="absolute inset-0 rounded-full bg-emerald-100 ring-8 ring-emerald-50" />
							<div className="relative flex h-14 w-14 animate-[popup_0.5s_0.2s_cubic-bezier(0.34,1.56,0.64,1)_both] items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-2xl font-bold text-white shadow-lg shadow-emerald-500/40">
								✓
							</div>
						</div>

						<p className="text-xl font-extrabold tracking-tight text-gray-900">
							Berhasil!
						</p>
						<p className="mt-2 text-sm leading-relaxed text-gray-500">
							{flash}
						</p>

						<button
							type="button"
							onClick={() => setFlash("")}
							className="mt-6 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/40 active:scale-95"
						>
							Oke
						</button>

						{/* Progress bar 4 detik */}
						<div className="absolute bottom-0 left-0 h-1 w-full bg-emerald-100">
							<div className="h-full origin-left animate-[shrink_4s_linear_both] bg-gradient-to-r from-emerald-400 to-teal-500" />
						</div>
					</div>
				</div>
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

						<Editor
							onChange={(content, images) => {
								setContent(content);
								setImages(images);
							}}
						/>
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
