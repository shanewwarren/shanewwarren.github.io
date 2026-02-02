import { CATEGORY_COLORS, type Category } from "@/utils/cardColors";
import { cn } from "@/utils/cn";

interface Props {
	name: Category;
	count: number;
	href: string;
}

export function FolderCard({ name, count, href }: Props) {
	const colors = CATEGORY_COLORS[name];

	return (
		<a
			href={href}
			className={cn(
				colors.bg,
				colors.hover,
				"group relative flex h-40 flex-col justify-end overflow-hidden rounded-2xl p-5 shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl",
			)}
		>
			{/* Paper documents peeking out */}
			<div className="absolute right-3 top-3 flex gap-1.5">
				<div className="h-8 w-6 -rotate-3 rounded-sm bg-white/80 shadow-sm transition-transform group-hover:-rotate-6" />
				<div className="h-8 w-6 rounded-sm bg-white/90 shadow-sm transition-transform group-hover:rotate-2" />
				<div className="h-8 w-6 rotate-3 rounded-sm bg-white/80 shadow-sm transition-transform group-hover:rotate-6" />
			</div>

			{/* Folder label */}
			<div className="mt-auto">
				<h3 className={cn(colors.text, "text-xl font-bold")}>{colors.label}</h3>
				<p className={cn(colors.text, "mt-0.5 text-sm opacity-80")}>
					{count} {count === 1 ? "post" : "posts"}
				</p>
			</div>
		</a>
	);
}
