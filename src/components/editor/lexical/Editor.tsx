import { useEffect } from "react";
import { $getRoot, $isElementNode, type LexicalNode } from "lexical";

import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $isImageNode } from "./nodes/ImageNode";
import { appExtension } from "./EditorExtension";
import Toolbar from "./Toolbar";

interface ArticleEditorProps {
	onChange: (content: string, images: string[]) => void;
	initialContent?: string;
}

function EditorChangeListener({ onChange }: ArticleEditorProps) {
	const [editor] = useLexicalComposerContext();

	useEffect(() => {
		return editor.registerUpdateListener(
			({ editorState, dirtyElements, dirtyLeaves }) => {
				if (dirtyElements.size === 0 && dirtyLeaves.size === 0) return;

				const content = JSON.stringify(editorState.toJSON());

				const images: string[] = [];

				editorState.read(() => {
					const root = $getRoot();

					function traverse(node: LexicalNode) {
						if ($isElementNode(node)) {
							node.getChildren().forEach(traverse);
						}

						// save to array
						if ($isImageNode(node)) {
							const src = node.getSrc();

							// console.log("ImageNode src:", src);

							// if (typeof src === "string" && src.trim() !== "") {
							// 	images.push(
							// 		src.replace(
							// 			/^\/api\/articles\/uploads/,
							// 			"",
							// 		),
							// 	);
							// }

							// mengambil nama image untuk article
							if (typeof src === "string" && src.trim() !== "") {
								const clean = src.replace(
									/^\/api\/articles\/uploads/,
									"",
								);
								const filename = clean.split("/").pop() ?? "";
								images.push(filename);
							}
						}
					}

					traverse(root);
				});

				onChange(content, images);
			},
		);
	}, [editor, onChange]);

	return null;
}

function EditorInitializer({ content }: { content?: string }) {
	const [editor] = useLexicalComposerContext();

	useEffect(() => {
		if (!content) return;

		try {
			const editorState = editor.parseEditorState(content);
			editor.setEditorState(editorState);
		} catch (error) {
			console.error("Gagal memuat konten artikel:", error);
		}
	}, [editor, content]);

	return null;
}

export default function Editor({
	onChange,
	initialContent,
}: ArticleEditorProps) {
	return (
		<LexicalExtensionComposer
			extension={appExtension}
			contentEditable={null}
		>
			<div className="overflow-hidden rounded-lg border border-gray-300 bg-white">
				<Toolbar />

				<ContentEditable
					className="min-h-75 p-5 outline-none editor-input"
					aria-label="Editor"
					aria-placeholder="Mulai menulis artikel..."
					placeholder={
						<div className="pointer-events-none absolute p-5 text-gray-400">
							Mulai Menulis ...
						</div>
					}
				/>
				<EditorInitializer content={initialContent} />
				<EditorChangeListener onChange={onChange} />
			</div>
		</LexicalExtensionComposer>
	);
}
