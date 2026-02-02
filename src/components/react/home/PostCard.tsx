import type { CollectionEntry } from "astro:content";
import { getTagColorClasses } from "@/utils/tagColors";

interface Props {
	post: CollectionEntry<"post">;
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

export function PostCard({ post }: Props) {
	const title = post.data.title;
	const description = post.data.description;
	const date = post.data.publishDate;
	const tags = post.data.tags ?? [];
	const href = `/posts/${post.id}/`;

	return (
		<a
			href={href}
			className="group block rounded-lg p-5 shadow-sm ring-1 ring-global-text/8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-global-text/12"
			style={{
				// Clean white/paper background (light mode) / dark paper (dark mode)
				backgroundColor: "var(--post-card-bg)",
			}}
		>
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
								className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getTagColorClasses(tag)}`}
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

			{/* CSS custom properties for theming */}
			<style>{`
				:root {
					--post-card-bg: oklch(99.5% 0.002 80);
				}
				[data-theme="dark"] {
					--post-card-bg: oklch(20% 0.015 50);
				}
			`}</style>
		</a>
	);
}
