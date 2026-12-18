import { useEffect, useState } from "react";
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

type ToolbarState = {
	bold: boolean;
	italic: boolean;
	underline: boolean;
	strikethrough: boolean;
};

const initialToolbarState: ToolbarState = {
	bold: false,
	italic: false,
	underline: false,
	strikethrough: false,
};

export default function Toolbar() {
	const [editor] = useLexicalComposerContext();
	const [active, setActive] = useState<ToolbarState>(initialToolbarState);

	useEffect(() => {
		return editor.registerUpdateListener(({ editorState }) => {
			editorState.read(() => {
				const selection = $getSelection();

				if (!$isRangeSelection(selection)) {
					setActive(initialToolbarState);
					return;
				}

				setActive({
					bold: selection.hasFormat("bold"),
					italic: selection.hasFormat("italic"),
					underline: selection.hasFormat("underline"),
					strikethrough: selection.hasFormat("strikethrough"),
				});
			});
		});
	}, [editor]);

	function formatText(
		format: "bold" | "italic" | "underline" | "strikethrough",
	) {
		editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
	}

	function formatHeading(tag: "h1" | "h2" | "h3") {
		editor.update(() => {
			const selection = $getSelection();

			if (!$isRangeSelection(selection)) return;

			$setBlocksType(selection, () => $createHeadingNode(tag));
		});
	}

	function formatAlignment(
		alignment: "left" | "center" | "right" | "justify",
	) {
		editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, alignment);
	}

	function insertLink() {
		const url = prompt("Masukkan URL:");

		if (!url) return;

		editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
	}

	const buttonClass = (isActive = false) =>
		`rounded px-3 py-2 text-sm transition hover:bg-gray-200 ${
			isActive ? "bg-blue-100 text-blue-700" : "text-gray-700"
		}`;

	return (
		<div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50 p-2">
			{/* Text formatting */}
			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatText("bold")}
				className={buttonClass(active.bold) + " font-bold"}
				title="Bold"
			>
				B
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatText("italic")}
				className={buttonClass(active.italic) + " italic"}
				title="Italic"
			>
				I
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatText("underline")}
				className={buttonClass(active.underline) + " underline"}
				title="Underline"
			>
				U
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatText("strikethrough")}
				className={buttonClass(active.strikethrough) + " line-through"}
				title="Strikethrough"
			>
				S
			</button>

			<div className="mx-1 h-6 border-l border-gray-300" />

			{/* Headings */}
			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatHeading("h1")}
				className={buttonClass()}
				title="Heading 1"
			>
				H1
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatHeading("h2")}
				className={buttonClass()}
				title="Heading 2"
			>
				H2
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatHeading("h3")}
				className={buttonClass()}
				title="Heading 3"
			>
				H3
			</button>

			<div className="mx-1 h-6 border-l border-gray-300" />

			{/* Alignment */}
			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatAlignment("left")}
				className={buttonClass()}
				title="Align Left"
			>
				☰
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatAlignment("center")}
				className={buttonClass()}
				title="Align Center"
			>
				≡
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatAlignment("right")}
				className={buttonClass()}
				title="Align Right"
			>
				☷
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatAlignment("justify")}
				className={buttonClass()}
				title="Justify"
			>
				▤
			</button>

			<div className="mx-1 h-6 border-l border-gray-300" />

			{/* Lists */}
			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() =>
					editor.dispatchCommand(
						INSERT_UNORDERED_LIST_COMMAND,
						undefined,
					)
				}
				className={buttonClass()}
				title="Bullet List"
			>
				• List
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() =>
					editor.dispatchCommand(
						INSERT_ORDERED_LIST_COMMAND,
						undefined,
					)
				}
				className={buttonClass()}
				title="Numbered List"
			>
				1. List
			</button>

			<div className="mx-1 h-6 border-l border-gray-300" />

			{/* Link */}
			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={insertLink}
				className={buttonClass()}
				title="Insert Link"
			>
				Link
			</button>

			<div className="mx-1 h-6 border-l border-gray-300" />

			{/* History */}
			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
				className={buttonClass()}
				title="Undo"
			>
				↶
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
				className={buttonClass()}
				title="Redo"
			>
				↷
			</button>
		</div>
	);
}
