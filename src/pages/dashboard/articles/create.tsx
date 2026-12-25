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
	const [status, setStatus] = useState(false);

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
					images: images,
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

	console.log(flash, images);

	return (
		<>
			{/* flash */}

			{flash && (
				<div
					className="fixed inset-0 z-50 flex animate-[autohide_0.3s_ease-in_4s_both] items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
					role="dialog"
					aria-modal="true"
					aria-live="polite"
				>
					<div className="relative w-full max-w-sm animate-[popup_0.4s_ease-out_both] overflow-hidden rounded-xl border border-slate-200 bg-white p-7 text-center shadow-2xl">
						{/* Tombol tutup */}
						<button
							type="button"
							onClick={() => setFlash("")}
							className="absolute right-3 top-3 rounded-md p-2 text-slate-400 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-700"
							aria-label="Tutup"
						>
							✕
						</button>

						{/* Ikon */}
						<div
							className={`mx-auto mb-5 flex size-16 items-center justify-center rounded-full ring-8 ${
								status
									? "bg-blue-50 ring-blue-50/60"
									: "bg-red-50 ring-red-50/60"
							}`}
						>
							<div
								className={`flex size-12 items-center justify-center rounded-full text-2xl font-bold text-white shadow-md ${
									status
										? "bg-[#4e73df] shadow-blue-500/20"
										: "bg-[#e74a3b] shadow-red-500/20"
								}`}
							>
								{status ? "✓" : "✕"}
							</div>
						</div>

						{/* Pesan */}
						{/* <p className="text-xl font-bold tracking-tight text-slate-800">
							{status ? "Berhasil!" : "Gagal!"}
						</p> */}

						<p className="mt-2 text-sm capitalize leading-relaxed text-slate-500">
							{flash}
						</p>

						{/* Tombol */}
						<button
							type="button"
							onClick={() => setFlash("")}
							className={`mt-6 w-full rounded-md px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.98] ${
								status
									? "bg-[#4e73df] hover:bg-[#2e59d9]"
									: "bg-[#e74a3b] hover:bg-[#d52a1a]"
							}`}
						>
							Oke
						</button>

						{/* Progress bar */}
						<div
							className={`absolute bottom-0 left-0 h-1 w-full ${
								status ? "bg-blue-50" : "bg-red-50"
							}`}
						>
							<div
								className={`h-full origin-left animate-[shrink_4s_linear_both] ${
									status ? "bg-[#4e73df]" : "bg-[#e74a3b]"
								}`}
							/>
						</div>
					</div>
				</div>
			)}

			{/* main */}

			<div className="min-h-screen w-full rounded-lg border border-slate-200 border-t-4 border-t-[#4e73df] bg-white p-6 shadow-sm sm:p-8">
				{/* Header */}
				<div className="mb-8 border-b border-slate-200 pb-5">
					<h1 className="text-xl font-bold tracking-wide text-slate-800">
						Post Artikel
					</h1>
					<p className="mt-1 text-sm text-slate-500">
						create and publish an article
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
							<Editor
								onChange={(content, images) => {
									setContent(content);
									setImages(images);
								}}
							/>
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

Create.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Create;
