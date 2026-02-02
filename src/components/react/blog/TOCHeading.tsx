import { cn } from "@/utils/cn";
import type { TocItem } from "@/utils/generateToc";

interface Props {
	heading: TocItem;
}

export function TOCHeading({ heading }: Props) {
	const { children, depth, slug, text } = heading;

	return (
		<li className={cn(depth > 2 && "ml-3")}>
			<a
				className={cn(
					"text-muted hover:text-accent block py-1 text-sm leading-snug transition-colors",
					depth > 2 && "text-xs",
				)}
				href={`#${slug}`}
			>
				{text}
			</a>
			{children.length > 0 && (
				<ol className="space-y-0.5">
					{children.map((subheading) => (
						<TOCHeading key={subheading.slug} heading={subheading} />
					))}
				</ol>
			)}
		</li>
	);
}
