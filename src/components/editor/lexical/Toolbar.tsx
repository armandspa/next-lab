import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
	FORMAT_TEXT_COMMAND,
	FORMAT_ELEMENT_COMMAND,
	UNDO_COMMAND,
	REDO_COMMAND,
	$getSelection,
	$isRangeSelection,
} from "lexical";
import { $setBlocksType } from "@lexical/selection";
import { $createHeadingNode } from "@lexical/rich-text";

import {
	INSERT_UNORDERED_LIST_COMMAND,
	INSERT_ORDERED_LIST_COMMAND,
} from "@lexical/list";

import { TOGGLE_LINK_COMMAND } from "@lexical/link";

export default function Toolbar() {
	const [editor] = useLexicalComposerContext();

	const formatText = (
		format: "bold" | "italic" | "underline" | "strikethrough",
	) => {
		editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
	};

	const formatHeading = (tag: "h1" | "h2" | "h3") => {
		editor.update(() => {
			const selection = $getSelection();

			if ($isRangeSelection(selection)) {
				$setBlocksType(selection, () => $createHeadingNode(tag));
			}
		});
	};

	const formatAlignment = (
		alignment: "left" | "center" | "right" | "justify",
	) => {
		editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, alignment);
	};

	const insertLink = () => {
		const url = window.prompt("Masukkan URL:");

		if (url) {
			editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
		}
	};

	return (
		<div className="flex flex-wrap items-center gap-2 border-b border-gray-200 p-3">
			{/* Text formatting */}
			<button
				type="button"
				onClick={() => formatText("bold")}
				className="toolbar-btn font-bold"
			>
				B
			</button>

			<button
				type="button"
				onClick={() => formatText("italic")}
				className="toolbar-btn italic"
			>
				I
			</button>

			<button
				type="button"
				onClick={() => formatText("underline")}
				className="toolbar-btn underline"
			>
				U
			</button>

			<button
				type="button"
				onClick={() => formatText("strikethrough")}
				className="toolbar-btn line-through"
			>
				S
			</button>

			<div className="mx-1 h-6 border-l" />

			{/* Heading */}
			<button
				type="button"
				onClick={() => formatHeading("h1")}
				className="toolbar-btn"
			>
				H1
			</button>

			<button
				type="button"
				onClick={() => formatHeading("h2")}
				className="toolbar-btn"
			>
				H2
			</button>

			<button
				type="button"
				onClick={() => formatHeading("h3")}
				className="toolbar-btn"
			>
				H3
			</button>

			<div className="mx-1 h-6 border-l" />

			{/* Alignment */}
			<button
				type="button"
				onClick={() => formatAlignment("left")}
				className="toolbar-btn"
			>
				Left
			</button>

			<button
				type="button"
				onClick={() => formatAlignment("center")}
				className="toolbar-btn"
			>
				Center
			</button>

			<button
				type="button"
				onClick={() => formatAlignment("right")}
				className="toolbar-btn"
			>
				Right
			</button>

			<button
				type="button"
				onClick={() => formatAlignment("justify")}
				className="toolbar-btn"
			>
				Justify
			</button>

			<div className="mx-1 h-6 border-l" />

			{/* Lists */}
			<button
				type="button"
				onClick={() =>
					editor.dispatchCommand(
						INSERT_UNORDERED_LIST_COMMAND,
						undefined,
					)
				}
				className="toolbar-btn"
			>
				• List
			</button>

			<button
				type="button"
				onClick={() =>
					editor.dispatchCommand(
						INSERT_ORDERED_LIST_COMMAND,
						undefined,
					)
				}
				className="toolbar-btn"
			>
				1. List
			</button>

			<div className="mx-1 h-6 border-l" />

			{/* Link */}
			<button type="button" onClick={insertLink} className="toolbar-btn">
				Link
			</button>

			{/* History */}
			<button
				type="button"
				onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
				className="toolbar-btn"
			>
				Undo
			</button>

			<button
				type="button"
				onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
				className="toolbar-btn"
			>
				Redo
			</button>
		</div>
	);
}
