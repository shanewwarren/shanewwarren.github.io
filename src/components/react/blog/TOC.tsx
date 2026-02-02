import type { MarkdownHeading } from "astro";
import { generateToc } from "@/utils/generateToc";
import { TOCHeading } from "./TOCHeading";

interface Props {
	headings: MarkdownHeading[];
}

export function TOC({ headings }: Props) {
	const toc = generateToc(headings);

	return (
		<details
			open
			className="rounded-lg border border-global-text/10 bg-global-text/[0.02] p-4 lg:sticky lg:top-12 lg:order-2 lg:-me-32 lg:basis-64"
		>
			<summary className="text-accent-2 hover:text-accent cursor-pointer text-sm font-semibold uppercase tracking-wide">
				On this page
			</summary>
			<nav className="mt-3">
				<ol className="space-y-1 border-l border-global-text/10 pl-3">
					{toc.map((heading) => (
						<TOCHeading key={heading.slug} heading={heading} />
					))}
				</ol>
			</nav>
		</details>
	);
}
