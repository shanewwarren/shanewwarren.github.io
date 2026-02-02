import type { CollectionEntry } from "astro:content";
import type { ElementType } from "react";
import { getTagColorClasses } from "@/utils/tagColors";
import { FormattedDate } from "../FormattedDate";

interface Props {
	as?: ElementType;
	post: CollectionEntry<"post">;
	variant?: "default" | "featured";
	showDescription?: boolean;
	showTags?: boolean;
}

export function PostPreview({
	as: Tag = "div",
	post,
	variant = "default",
	showDescription = true,
	showTags = false,
}: Props) {
	const isFeatured = variant === "featured";

	const baseCardClasses =
		"rounded-xl border border-global-text/10 bg-global-bg px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-global-text/20 hover:shadow-lg hover:shadow-global-text/5";
	const featuredClasses = isFeatured ? "border-l-[3px] border-l-coral bg-coral/5" : "";

	return (
		<article className={`${baseCardClasses} ${featuredClasses}`}>
			<Tag>
				{post.data.draft && (
					<span className="mr-2 rounded bg-red-500/10 px-1.5 py-0.5 text-xs font-semibold text-red-600">
						Draft
					</span>
				)}
				<a
					className="text-accent-2 hover:text-accent leading-snug font-semibold no-underline transition-colors"
					href={`/posts/${post.id}/`}
				>
					{post.data.title}
				</a>
			</Tag>
			{showDescription && post.data.description && (
				<p className="text-global-text/70 mt-2 line-clamp-2 text-sm leading-relaxed">
					{post.data.description}
				</p>
			)}
			<div className="text-global-text/50 mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
				<FormattedDate date={post.data.publishDate} />
				{showTags && post.data.tags && post.data.tags.length > 0 && (
					<>
						<span className="text-global-text/30">|</span>
						<div className="flex flex-wrap gap-1.5">
							{post.data.tags.slice(0, 3).map((tag) => (
								<a
									key={tag}
									href={`/tags/${tag}/`}
									className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-all hover:scale-105 hover:brightness-110 ${getTagColorClasses(tag)}`}
								>
									{tag}
								</a>
							))}
						</div>
					</>
				)}
			</div>
		</article>
	);
}
