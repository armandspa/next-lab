import { useEffect, useState, useRef } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";

import {
	FORMAT_TEXT_COMMAND,
	FORMAT_ELEMENT_COMMAND,
	UNDO_COMMAND,
	REDO_COMMAND,
	$getRoot,
	$getSelection,
	$isRangeSelection,
	$isElementNode,
	SELECTION_CHANGE_COMMAND,
	COMMAND_PRIORITY_LOW,
} from "lexical";
import { $createImageNode } from "./nodes/ImageNode";

import { $setBlocksType } from "@lexical/selection";
import { $createHeadingNode, $isHeadingNode } from "@lexical/rich-text";

import {
	INSERT_UNORDERED_LIST_COMMAND,
	INSERT_ORDERED_LIST_COMMAND,
	$isListNode,
} from "@lexical/list";

import { TOGGLE_LINK_COMMAND, $isLinkNode } from "@lexical/link";

import { ImagePlus, Loader2 } from "lucide-react";

type ToolbarState = {
	bold: boolean;
	italic: boolean;
	underline: boolean;
	strikethrough: boolean;
	h1: boolean;
	h2: boolean;
	h3: boolean;
	alignLeft: boolean;
	alignCenter: boolean;
	alignRight: boolean;
	alignJustify: boolean;
	bulletList: boolean;
	numberedList: boolean;
	link: boolean;
};

const initialToolbarState: ToolbarState = {
	bold: false,
	italic: false,
	underline: false,
	strikethrough: false,
	h1: false,
	h2: false,
	h3: false,
	alignLeft: false,
	alignCenter: false,
	alignRight: false,
	alignJustify: false,
	bulletList: false,
	numberedList: false,
	link: false,
};

export default function Toolbar() {
	const [editor] = useLexicalComposerContext();
	const [active, setActive] = useState<ToolbarState>(initialToolbarState);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [uploading, setUploading] = useState(false);

	// handle upload images

	const handleImageUpload = async (
		event: React.ChangeEvent<HTMLInputElement>,
	) => {
		const file = event.target.files?.[0];

		if (!file) return;

		try {
			setUploading(true);

			const formData = new FormData();

			formData.append("image", file);

			const token = localStorage.getItem("token");
			// API route to display  & upload an image
			const response = await fetch("/api/articles/uploads", {
				method: "POST",
				body: formData,
				headers: {
					Authorization: `${token}`,
				},
			});

			// mendapatkan url images dari api untuk menapilkan images di editor dibagian editor.update()
			const result = await response.json();
			console.log(result)

			if (!response.ok) {
				console.error(response);
			}

			const imageUrl = result.url;

			editor.update(() => {
				const imageNode = $createImageNode(imageUrl, file.name);

				const selection = $getSelection();

				if ($isRangeSelection(selection)) {
					selection.insertNodes([imageNode]);
				} else {
					$getRoot().append(imageNode);
				}
			});
		} catch (error) {
			console.error(error);

			alert(
				error instanceof Error ? error.message : "Upload gambar gagal",
			);
		} finally {
			// setTimeout(() => {

			// },3000)
			setUploading(false);
			event.target.value = "";
		}
	};

	useEffect(() => {
		const updateToolbar = () => {
			editor.getEditorState().read(() => {
				const selection = $getSelection();

				if (!$isRangeSelection(selection)) {
					setActive(initialToolbarState);
					return;
				}

				const anchorNode = selection.anchor.getNode();
				const parent = anchorNode.getParent();

				// const topLevel = anchorNode.getTopLevelElementOrThrow();
				const topLevel = anchorNode.getTopLevelElement();

				if (!topLevel) {
					return;
				}

				const headingTag = $isHeadingNode(topLevel)
					? topLevel.getTag()
					: "";

				const alignment = $isElementNode(topLevel)
					? topLevel.getFormatType()
					: "left";

				const listNode = $isListNode(topLevel)
					? topLevel
					: $isListNode(parent)
						? parent
						: null;

				const linkNode = $isLinkNode(anchorNode)
					? anchorNode
					: $isLinkNode(parent)
						? parent
						: null;

				setActive({
					bold: selection.hasFormat("bold"),
					italic: selection.hasFormat("italic"),
					underline: selection.hasFormat("underline"),
					strikethrough: selection.hasFormat("strikethrough"),

					h1: headingTag === "h1",
					h2: headingTag === "h2",
					h3: headingTag === "h3",

					alignLeft: alignment === "left",
					alignCenter: alignment === "center",
					alignRight: alignment === "right",
					alignJustify: alignment === "justify",

					bulletList: listNode?.getListType() === "bullet",
					numberedList: listNode?.getListType() === "number",

					link: linkNode !== null,
				});
			});
		};

		const unregisterUpdate = editor.registerUpdateListener(updateToolbar);

		const unregisterSelection = editor.registerCommand(
			SELECTION_CHANGE_COMMAND,
			() => {
				updateToolbar();
				return false;
			},
			COMMAND_PRIORITY_LOW,
		);

		updateToolbar();

		return () => {
			unregisterUpdate();
			unregisterSelection();
		};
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
			{/* Text Formatting */}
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
				className={buttonClass(active.h1)}
				title="Heading 1"
			>
				H1
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatHeading("h2")}
				className={buttonClass(active.h2)}
				title="Heading 2"
			>
				H2
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatHeading("h3")}
				className={buttonClass(active.h3)}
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
				className={buttonClass(active.alignLeft)}
				title="Align Left"
			>
				☰
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatAlignment("center")}
				className={buttonClass(active.alignCenter)}
				title="Align Center"
			>
				≡
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatAlignment("right")}
				className={buttonClass(active.alignRight)}
				title="Align Right"
			>
				☷
			</button>

			<button
				type="button"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => formatAlignment("justify")}
				className={buttonClass(active.alignJustify)}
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
				className={buttonClass(active.bulletList)}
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
				className={buttonClass(active.numberedList)}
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
				className={buttonClass(active.link)}
				title="Insert Link"
			>
				URL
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

			<div className="flex items-center gap-3">
				<button
					type="button"
					disabled={uploading}
					onClick={() => fileInputRef.current?.click()}
					className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
				>
					{uploading ? (
						<>
							<Loader2 size={17} className="animate-spin" />
							Uploading...
						</>
					) : (
						<>
							<ImagePlus size={17} />
						</>
					)}
				</button>

				<input
					ref={fileInputRef}
					type="file"
					accept="image/jpeg,image/png,image/webp,image/gif"
					className="hidden"
					onChange={handleImageUpload}
				/>
			</div>
		</div>
	);
}
