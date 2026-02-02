import type { CollectionEntry } from "astro:content";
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
	const _baselineOffset = 5; // Offset to align line with text baseline
	const _linesStartAt = topPadding + headerHeight;

	return (
		<a
			href={href}
			className="group border-t-4 border-amber-950/50 relative block aspect-3/2 overflow-hidden rounded-lg shadow-sm ring-1 ring-global-text/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-global-text/15"
			style={{
				backgroundColor: "var(--note-card-bg)",
			}}
		>
			{/* Ruled lines - anchored from bottom, adjusted for text baseline */}
			{/* <div
				className="pointer-events-none absolute inset-x-0 bottom-0"
				style={{
					top: `${linesStartAt}px`,
					backgroundImage: `repeating-linear-gradient(to top, transparent, transparent ${lineHeight - 1}px, var(--note-card-line) ${lineHeight - 1}px, var(--note-card-line) ${lineHeight}px)`,
					backgroundPosition: `0 calc(100% - ${bottomPadding + baselineOffset}px)`,
				}}
			/> */}

			{/* Corner fold effect */}
			{/* <div
				className="pointer-events-none absolute right-0 top-0 h-6 w-6"
				style={{
					background: "linear-gradient(135deg, var(--note-card-fold) 50%, transparent 50%)",
				}}
			/> */}

			{/* Content */}
			<div className="relative z-10 h-full" style={{ padding: `${topPadding}px ${sidePadding}px` }}>
				{/* Title in the blank header area (above the lines) */}
				<h3
					className="line-clamp-2 font-semibold transition-colors group-hover:text-accent"
					style={{
						height: `${headerHeight}px`,
						lineHeight: "1.3",
						color: "var(--note-card-text)",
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
							color: "var(--note-card-text-muted)",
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
								className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getTagColorClasses(tag)}`}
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
						color: "var(--note-card-text-muted)",
					}}
				>
					{formatAppleNotesDate(date)}
				</time>
			</div>

			{/* CSS custom properties for theming - legal notepad colors */}
			<style>{`
				:root {
					--note-card-bg: oklch(98% 0.05 94.8);
					--note-card-line: oklch(70% 0.08 95 / 0.5);
					--note-card-fold: oklch(88% 0.05 95);
					--note-card-text: oklch(25% 0.02 50);
					--note-card-text-muted: oklch(40% 0.02 50);
				}
				[data-theme="dark"] {
					--note-card-bg: oklch(28% 0.04 85);
					--note-card-line: oklch(40% 0.03 85 / 0.5);
					--note-card-fold: oklch(24% 0.03 85);
					--note-card-text: oklch(90% 0.02 85);
					--note-card-text-muted: oklch(70% 0.02 85);
				}
			`}</style>
		</a>
	);
}
