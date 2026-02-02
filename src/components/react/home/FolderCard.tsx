import { CATEGORY_COLORS, type Category } from "@/utils/cardColors";
import { cn } from "@/utils/cn";

interface Props {
	name: Category;
	count: number;
	href: string;
}

// Document configurations with stable keys
const DOCS = [
	{ id: "doc-left", baseRotate: "-rotate-6", hoverRotate: "group-hover:-rotate-10" },
	{ id: "doc-center", baseRotate: "", hoverRotate: "z-10 group-hover:-translate-y-1" },
	{ id: "doc-right", baseRotate: "rotate-6", hoverRotate: "group-hover:rotate-10" },
];

// Helper to get doc classes based on position and total count
function getDocClasses(index: number, total: number): string {
	if (total === 1) return "";
	if (total === 2) {
		return index === 0 ? "-rotate-6 group-hover:-rotate-10" : "rotate-6 group-hover:rotate-10";
	}
	// total === 3
	if (index === 0) return "-rotate-6 group-hover:-rotate-10";
	if (index === 1) return "z-10 group-hover:-translate-y-1";
	return "rotate-6 group-hover:rotate-10";
}

export function FolderCard({ name, count, href }: Props) {
	const colors = CATEGORY_COLORS[name];
	const visibleDocs = Math.min(count, 3);

	return (
		<a href={href} className="group block transition-transform duration-200 hover:-translate-y-1">
			<div className="relative h-44 w-full">
				<div className="inset-shadow">
					{/* Back layer with folder tab shape - fills entire viewBox */}
					<svg
						className={cn("absolute inset-0 h-full w-full", colors.backText)}
						viewBox="0 0 200 176"
						preserveAspectRatio="none"
						fill="none"
					>
						<path
							d="M0 24
						   C0 10.7 10.7 0 24 0
						   H64
						   C72 0 79 4 83 10
						   L89 20
						   C93 26 100 30 108 30
						   H176
						   C189.3 30 200 40.7 200 54
						   V152
						   C200 165.3 189.3 176 176 176
						   H24
						   C10.7 176 0 165.3 0 152
						   Z"
							className={"fill-current"}
						/>
					</svg>
				</div>

				{/* Documents peeking out */}
				{visibleDocs > 0 && (
					<div className="absolute left-1/2 top-6 z-10 flex -translate-x-1/2 gap-1">
						{DOCS.slice(0, visibleDocs).map((doc, i) => (
							<div
								key={doc.id}
								className={cn(
									"flex h-20 w-14 flex-col gap-1.5 rounded-t-sm bg-white/95 px-2 pt-3 shadow-sm transition-transform duration-200",
									getDocClasses(i, visibleDocs),
								)}
							>
								{/* Document lines */}
								<div className="h-1 w-full rounded-full bg-gray-300/80" />
								<div className="h-1 w-3/4 rounded-full bg-gray-300/80" />
								<div className="h-1 w-full rounded-full bg-gray-300/80" />
								<div className="h-1 w-1/2 rounded-full bg-gray-300/80" />
							</div>
						))}
					</div>
				)}

				{/* Front layer - flat top, rounded bottom */}
				<div
					className={cn(
						colors.bg,
						"absolute bottom-0 left-[0px] right-[0px] z-20 h-[55%] rounded-tl-2xl rounded-tr-2xl rounded-b-3xl shadow-lg transition-colors duration-200",
					)}
				>
					{/* Label and count at bottom left */}
					<div className="absolute bottom-4 left-5">
						<h3 className={cn(colors.text, "text-xl font-semibold")}>{colors.label}</h3>
						<p className={cn(colors.text, "text-sm opacity-70")}>{count}</p>
					</div>
				</div>
			</div>
		</a>
	);
}
