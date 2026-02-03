import { useCallback, useState } from "react";
import { menuLinks, siteConfig } from "@/site.config";
import { cn } from "@/utils/cn";
import { Search } from "./Search";
import { ThemeToggle } from "./ThemeToggle";

interface Props {
	pathname: string;
}

function WaypointLogo({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			className={className}
			fill="none"
			focusable="false"
			viewBox="0 0 24 32"
			xmlns="http://www.w3.org/2000/svg"
		>
			<title>Waypoint Logo</title>
			{/* Tiwaz-inspired rune - upward arrow/path symbol */}
			<path
				d="M12 2L4 14h6v16h4V14h6L12 2z"
				fill="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export function Header({ pathname }: Props) {
	const [menuOpen, setMenuOpen] = useState(false);

	const toggleMenu = useCallback(() => {
		setMenuOpen((prev) => !prev);
	}, []);

	return (
		<header
			className={cn("group relative mb-16 flex items-center justify-between", menuOpen && "menu-open")}
			id="main-header"
		>
			{/* Logo + Site Name + Nav */}
			<div className="flex flex-col gap-1">
				<a
					aria-current={pathname === "/" ? "page" : undefined}
					className="text-accent inline-flex items-center gap-2 transition-opacity hover:opacity-80"
					href="/"
				>
					<WaypointLogo className="h-6 w-5" />
					<span className="text-xl font-bold tracking-tight">{siteConfig.title}</span>
				</a>
				<nav
					aria-label="Main menu"
					className={cn(
						"bg-global-bg absolute -inset-x-4 top-14 hidden flex-col gap-1 px-4 py-4 sm:static sm:flex sm:flex-row sm:gap-0 sm:bg-transparent sm:p-0",
						menuOpen && "z-50 flex",
					)}
					id="navigation-menu"
				>
					{menuLinks.map((link, index) => (
						<a
							key={link.path}
							aria-current={pathname === link.path ? "page" : undefined}
							className={cn(
								"text-muted hover:text-global-text py-2 text-sm transition-colors sm:py-0",
								index > 0 && "sm:before:text-muted sm:before:mx-2 sm:before:content-['/']",
								pathname === link.path && "text-global-text",
							)}
							href={link.path}
						>
							{link.title}
						</a>
					))}
				</nav>
			</div>

			{/* Actions */}
			<div className="flex items-center gap-1">
				<Search />
				<ThemeToggle />
				<button
					aria-expanded={menuOpen}
					aria-haspopup="menu"
					className="relative ms-2 h-8 w-8 sm:hidden"
					id="toggle-navigation-menu"
					type="button"
					onClick={toggleMenu}
				>
					<span className="sr-only">Open main menu</span>
					<svg
						aria-hidden="true"
						className={cn(
							"absolute start-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 transition-all",
							menuOpen && "scale-0 opacity-0",
						)}
						fill="none"
						focusable="false"
						stroke="currentColor"
						strokeWidth="1.5"
						viewBox="0 0 24 24"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path d="M3.75 9h16.5m-16.5 6.75h16.5" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
					<svg
						aria-hidden="true"
						className={cn(
							"text-accent absolute start-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 transition-all",
							menuOpen ? "scale-100 opacity-100" : "scale-0 opacity-0",
						)}
						fill="none"
						focusable="false"
						stroke="currentColor"
						strokeWidth="1.5"
						viewBox="0 0 24 24"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</button>
			</div>
		</header>
	);
}
