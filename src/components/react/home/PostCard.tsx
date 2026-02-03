import type { CollectionEntry } from "astro:content";
import { cn } from "@/utils/cn";
import { getTagColorClasses } from "@/utils/tagColors";

interface Props {
	post: CollectionEntry<"post">;
	coverImageSrc?: string | undefined;
}

// Apple Notes date format: "WED, 26 APR 23"
function formatAppleNotesDate(date: Date): string {
	const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
	const months = [
		"JAN",
		"FEB",
		"MAR",
		"APR",
		"MAY",
		"JUN",
		"JUL",
		"AUG",
		"SEP",
		"OCT",
		"NOV",
		"DEC",
	];

	const day = days[date.getDay()];
	const dateNum = date.getDate();
	const month = months[date.getMonth()];
	const year = String(date.getFullYear()).slice(-2);

	return `${day}, ${dateNum} ${month} ${year}`;
}

export function PostCard({ post, coverImageSrc }: Props) {
	const title = post.data.title;
	const description = post.data.description;
	const date = post.data.publishDate;
	const tags = post.data.tags ?? [];
	const href = `/posts/${post.id}/`;
	const coverImageAlt = post.data.coverImage?.alt ?? title;

	return (
		<a
			href={href}
			className="group block overflow-hidden rounded-lg shadow-sm ring-1 ring-global-text/8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-global-text/12"
			style={{
				// Clean white/paper background (light mode) / dark paper (dark mode)
				backgroundColor: "var(--color-post-card-bg)",
			}}
		>
			{/* Cover image or placeholder */}
			<div className="aspect-video w-full overflow-hidden">
				{coverImageSrc ? (
					<img
						src={coverImageSrc}
						alt={coverImageAlt}
						className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
					/>
				) : (
					<div
						className="flex h-full w-full items-center justify-center"
						style={{
							background:
								"linear-gradient(135deg, var(--color-global-text, #333) 0%, var(--color-muted, #666) 100%)",
							opacity: 0.08,
						}}
					>
						<svg
							className="h-12 w-12 text-global-text/20"
							fill="none"
							stroke="currentColor"
							strokeWidth="1"
							viewBox="0 0 24 24"
							aria-hidden="true"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
							/>
						</svg>
					</div>
				)}
			</div>

			{/* Content */}
			<div className="p-5">
				<h3 className="line-clamp-2 font-semibold text-global-text transition-colors group-hover:text-accent">
					{title}
				</h3>

				{description && (
					<p className="mt-2 line-clamp-2 text-sm leading-relaxed text-global-text/70">
						{description}
					</p>
				)}

				<div className="mt-3 flex flex-col gap-2">
					{tags.length > 0 && (
						<div className="flex flex-wrap gap-1.5">
							{tags.slice(0, 3).map((tag) => (
								<span
									key={tag}
									className={cn(
										"inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
										getTagColorClasses(tag),
									)}
								>
									{tag}
								</span>
							))}
						</div>
					)}
					<time
						dateTime={date.toISOString()}
						className="text-xs font-medium tracking-wide text-global-text/50"
					>
						{formatAppleNotesDate(date)}
					</time>
				</div>
			</div>
		</a>
	);
}
