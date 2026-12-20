import {
	$applyNodeReplacement,
	DecoratorNode,
	type LexicalNode,
	type NodeKey,
	type SerializedLexicalNode,
} from "lexical";
import type { ReactNode } from "react";
import Image from "next/image";

type SerializedImageNode = SerializedLexicalNode & {
	src: string;
	altText: string;
	width: number;
	height: number;
};

export class ImageNode extends DecoratorNode<ReactNode> {
	__src: string;
	__altText: string;

	static getType(): string {
		return "image";
	}

	 getSrc(): string {
    return this.__src
  }

	static clone(node: ImageNode): ImageNode {
		return new ImageNode(node.__src, node.__altText, node.__key);
	}

	constructor(src: string, altText = "", key?: NodeKey) {
		super(key);
		this.__src = src;
		this.__altText = altText;
	}

	static importJSON(serializedNode: SerializedImageNode): ImageNode {
		return $createImageNode(serializedNode.src, serializedNode.altText);
	}

	exportJSON(): SerializedImageNode {
		return {
			...super.exportJSON(),
			type: "image",
			src: this.__src,
			altText: this.__altText,
			width: 500,
			height: 300,
		};
	}

	createDOM(): HTMLElement {
		const div = document.createElement("div");
		div.className = "lexical-image";
		return div;
	}

	updateDOM(): false {
		return false;
	}

	decorate(): ReactNode {
		return (
			<Image
				src={this.__src}
				alt={this.__altText}
				width={800}
				height={450}
				unoptimized
				className="my-4w  h-auto rounded-lg nline-block"
			/>
		);
	}

	isInline(): false {
		return false;
	}
}

export function $createImageNode(src: string, altText = ""): ImageNode {
	return $applyNodeReplacement(new ImageNode(src, altText));
}

export function $isImageNode(
	node: LexicalNode | null | undefined,
): node is ImageNode {
	return node instanceof ImageNode;
}
