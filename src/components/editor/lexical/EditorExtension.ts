import { defineExtension, $getRoot } from "lexical";

import { RichTextExtension } from "@lexical/rich-text";
import { HistoryExtension } from "@lexical/history";
import { ClipboardDOMImportExtension } from "@lexical/clipboard";
import { ListExtension } from "@lexical/list";
import { LinkExtension } from "@lexical/link";

export const appExtension = defineExtension({
	name: "editor",
	namespace: "Editor",

	dependencies: [
		RichTextExtension,
		HistoryExtension,
		ClipboardDOMImportExtension,
		ListExtension,
		LinkExtension,
		$getRoot,
	],
});
