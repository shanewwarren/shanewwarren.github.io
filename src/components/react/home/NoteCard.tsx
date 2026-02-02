import type { CollectionEntry } from "astro:content";
import { cn } from "@/utils/cn";
import { getTagColorClasses } from "@/utils/tagColors";

interface Props {
	note: CollectionEntry<"note">;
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

export function NoteCard({ note }: Props) {
	const title = note.data.title;
	const description = note.data.description;
	const date = note.data.publishDate;
	const tags = note.data.tags ?? [];
	const href = `/notes/${note.id}/`;

	// Layout measurements
	const lineHeight = 24;
	const headerHeight = 48; // Blank area at top for title (like legal pad header)
	const topPadding = 16;
	const sidePadding = 20;
	const bottomPadding = 16; // Space below last line

	return (
		<a
			href={href}
			className="group border-t-4 border-amber-950/50 relative block aspect-3/2 overflow-hidden rounded-lg shadow-sm ring-1 ring-global-text/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-global-text/15"
			style={{
				backgroundColor: "var(--color-note-card-bg)",
			}}
		>
			{/* Content */}
			<div className="relative z-10 h-full" style={{ padding: `${topPadding}px ${sidePadding}px` }}>
				{/* Title in the blank header area (above the lines) */}
				<h3
					className="line-clamp-2 font-semibold transition-colors group-hover:text-accent"
					style={{
						height: `${headerHeight}px`,
						lineHeight: "1.3",
						color: "var(--color-note-card-text)",
					}}
				>
					{title}
				</h3>

				{/* Description sits on the ruled lines */}
				{description && (
					<p
						className="line-clamp-4 text-sm mt-1"
						style={{
							lineHeight: `${lineHeight}px`,
							color: "var(--color-note-card-text-muted)",
						}}
					>
						{description}
					</p>
				)}
			</div>

			{/* Tags and date positioned at bottom */}
			<div
				className="absolute z-10 flex flex-col gap-1.5"
				style={{
					left: `${sidePadding}px`,
					right: `${sidePadding}px`,
					bottom: `${bottomPadding}px`,
				}}
			>
				{tags.length > 0 && (
					<div className="flex flex-wrap gap-1.5">
						{tags.slice(0, 2).map((tag) => (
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
					className="text-xs font-medium tracking-wide"
					style={{
						lineHeight: `${lineHeight}px`,
						color: "var(--color-note-card-text-muted)",
					}}
				>
					{formatAppleNotesDate(date)}
				</time>
			</div>
		</a>
	);
}
