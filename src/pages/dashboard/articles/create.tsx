import { ReactElement, useState } from "react";
import type { NextPageWithLayout } from "../../_app";
import dynamic from "next/dynamic";

const ArticleEditor = dynamic(
	() => import("@/components/editor/lexical/ArticleEditor"),
	{
		ssr: false,
		loading: () => <p>Memuat editor...</p>,
	},
);

import DashboardLayout from "@/components/layouts/DashboardLayout";

const Create: NextPageWithLayout = () => {
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");

	console.log(title, content)

	return (
		<>
			<div className="w-full min-h-screen p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
				<h1 className="text-2xl font-bold text-gray-800 mb-6">
					Post Artikel
				</h1>

				<form className="space-y-6">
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

						<ArticleEditor onChange={setContent} />
					</div>

					<div className="flex justify-end">
						<button
							type="submit"
							className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
						>
							Publish Article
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
