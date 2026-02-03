import { menuLinks, siteConfig } from "@/site.config";

const year = new Date().getFullYear();

export function Footer() {
	return (
		<footer className="mt-auto flex w-full flex-col items-center justify-center gap-y-4 pt-20 pb-6 text-center text-sm text-gray-500 sm:flex-row sm:justify-between dark:text-gray-400">
			<div>
				&copy; {year} {siteConfig.author}
			</div>
			<nav
				aria-labelledby="footer_links"
				className="flex gap-x-1 sm:gap-x-0"
			>
				<p id="footer_links" className="sr-only">
					More on this site
				</p>
				{menuLinks.map((link, index) => (
					<a
						key={link.path}
						className="hover:text-global-text px-3 py-1 transition-colors hover:underline sm:py-0"
						href={link.path}
					>
						{index > 0 && <span className="text-gray-400 me-3 dark:text-gray-600">/</span>}
						{link.title}
					</a>
				))}
			</nav>
		</footer>
	);
}
