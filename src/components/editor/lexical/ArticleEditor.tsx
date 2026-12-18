import { useEffect } from "react";
import { $getRoot } from "lexical";

import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";

import { appExtension } from "./EditorExtension";
import Toolbar from "./Toolbar";

interface ArticleEditorProps {
	onChange: (content: string) => void;
}

function EditorChangeListener({ onChange }: ArticleEditorProps) {
	const [editor] = useLexicalComposerContext();

	useEffect(() => {
		return editor.registerUpdateListener(
			({ editorState, dirtyElements, dirtyLeaves }) => {
				if (dirtyElements.size === 0 && dirtyLeaves.size === 0) return;
				// const content = JSON.stringify(editorState.toJSON());
				// onChange(content);
				editorState.read(() => {
					const text = $getRoot().getTextContent();

					onChange(text);
				});
			},
		);
	}, [editor, onChange]);

	return null;
}

export default function ArticleEditor({ onChange }: ArticleEditorProps) {
	return (
		<LexicalExtensionComposer
			extension={appExtension}
			contentEditable={null}
		>
			<div className="overflow-hidden rounded-lg border border-gray-300 bg-white">
				<Toolbar />

				<ContentEditable
					className="min-h-75 p-5 outline-none"
					aria-label="Editor artikel"
					aria-placeholder="Mulai menulis artikel..."
					placeholder={
						<div className="pointer-events-none absolute p-5 text-gray-400">
							Mulai menulis artikel...
						</div>
					}
				/>

				<EditorChangeListener onChange={onChange} />
			</div>
		</LexicalExtensionComposer>
	);
}
