import { cn } from "@/utils/cn";
import { getTagColorClasses } from "@/utils/tagColors";
import { FormattedDate } from "../FormattedDate";

interface PostData {
	coverImage?: {
		alt: string;
		src: string;
	};
	draft?: boolean;
	publishDate: Date;
	tags?: string[];
	title: string;
	updatedDate?: Date;
}

interface Props {
	data: PostData;
	readingTime: string;
	coverImageSrc?: string;
}

const dateTimeOptions: Intl.DateTimeFormatOptions = {
	month: "long",
};

export function Masthead({ data, readingTime, coverImageSrc }: Props) {
	return (
		<header>
			{/* Cover image */}
			{data.coverImage && coverImageSrc && (
				<div className="-mx-4 mb-8 sm:-mx-8 lg:-mx-16">
					<img
						alt={data.coverImage.alt}
						className="aspect-video w-full object-cover"
						src={coverImageSrc}
					/>
				</div>
			)}

			{/* Tags as pills */}
			{data.tags && data.tags.length > 0 && (
				<div className="mb-4 flex flex-wrap gap-2">
					{data.tags.map((tag) => (
						<a
							key={tag}
							className={cn(
								"inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all hover:scale-105",
								getTagColorClasses(tag),
							)}
							data-pagefind-filter={`tag:${tag}`}
							href={`/tags/${tag}/`}
						>
							<span className="sr-only">View more blogs with the tag </span>
							{tag}
						</a>
					))}
				</div>
			)}

			{/* Draft indicator */}
			{data.draft && (
				<span className="mb-2 inline-block rounded bg-red-100 px-2 py-0.5 text-sm font-medium text-red-600 dark:bg-red-900/30 dark:text-red-400">
					Draft
				</span>
			)}

			{/* Title */}
			<h1 className="text-accent-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
				{data.title}
			</h1>

			{/* Meta line */}
			<div className="text-muted mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
				<span className="flex items-center gap-1.5">
					<svg
						aria-hidden="true"
						className="h-4 w-4"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
						/>
					</svg>
					<FormattedDate date={data.publishDate} dateTimeOptions={dateTimeOptions} />
				</span>
				<span className="text-muted/50">·</span>
				<span className="flex items-center gap-1.5">
					<svg
						aria-hidden="true"
						className="h-4 w-4"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
					{readingTime}
				</span>
				{data.updatedDate && (
					<>
						<span className="text-muted/50">·</span>
						<span className="text-quote flex items-center gap-1.5">
							<svg
								aria-hidden="true"
								className="h-4 w-4"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
								/>
							</svg>
							Updated{" "}
							<FormattedDate date={data.updatedDate} dateTimeOptions={dateTimeOptions} />
						</span>
					</>
				)}
			</div>
		</header>
	);
}
