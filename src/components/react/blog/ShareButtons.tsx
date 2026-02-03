import { useCallback, useState } from "react";

interface Props {
	title: string;
	url: string;
}

export function ShareButtons({ title, url }: Props) {
	const [copied, setCopied] = useState(false);

	const handleCopyLink = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(url);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Fallback for older browsers
			const textArea = document.createElement("textarea");
			textArea.value = url;
			document.body.appendChild(textArea);
			textArea.select();
			document.execCommand("copy");
			document.body.removeChild(textArea);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		}
	}, [url]);

	const handleTwitterShare = useCallback(() => {
		const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
		window.open(twitterUrl, "_blank", "noopener,noreferrer");
	}, [title, url]);

	const handleLinkedInShare = useCallback(() => {
		const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
		window.open(linkedInUrl, "_blank", "noopener,noreferrer");
	}, [url]);

	return (
		<div className="flex items-center gap-2">
			<span className="text-xs font-medium text-muted">Share:</span>

			{/* Copy Link */}
			<button
				onClick={handleCopyLink}
				className="group flex h-8 w-8 items-center justify-center rounded-full bg-global-text/5 transition-colors hover:bg-global-text/10"
				aria-label={copied ? "Link copied!" : "Copy link to clipboard"}
				title={copied ? "Link copied!" : "Copy link"}
			>
				{copied ? (
					<svg
						className="h-4 w-4 text-sage"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
					</svg>
				) : (
					<svg
						className="h-4 w-4 text-muted transition-colors group-hover:text-global-text"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
						/>
					</svg>
				)}
			</button>

			{/* Twitter/X */}
			<button
				onClick={handleTwitterShare}
				className="group flex h-8 w-8 items-center justify-center rounded-full bg-global-text/5 transition-colors hover:bg-global-text/10"
				aria-label="Share on X (Twitter)"
				title="Share on X"
			>
				<svg
					className="h-4 w-4 text-muted transition-colors group-hover:text-global-text"
					viewBox="0 0 24 24"
					fill="currentColor"
					aria-hidden="true"
				>
					<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
				</svg>
			</button>

			{/* LinkedIn */}
			<button
				onClick={handleLinkedInShare}
				className="group flex h-8 w-8 items-center justify-center rounded-full bg-global-text/5 transition-colors hover:bg-global-text/10"
				aria-label="Share on LinkedIn"
				title="Share on LinkedIn"
			>
				<svg
					className="h-4 w-4 text-muted transition-colors group-hover:text-global-text"
					viewBox="0 0 24 24"
					fill="currentColor"
					aria-hidden="true"
				>
					<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
				</svg>
			</button>
		</div>
	);
}
