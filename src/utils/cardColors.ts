// Pastel backgrounds for index cards (Apple Notes style)
export const PASTEL_BACKGROUNDS = [
	{ bg: "bg-rose-50", darkBg: "dark:bg-rose-950/30", name: "rose" },
	{ bg: "bg-sky-50", darkBg: "dark:bg-sky-950/30", name: "sky" },
	{ bg: "bg-amber-50", darkBg: "dark:bg-amber-950/30", name: "amber" },
	{ bg: "bg-emerald-50", darkBg: "dark:bg-emerald-950/30", name: "emerald" },
	{ bg: "bg-violet-50", darkBg: "dark:bg-violet-950/30", name: "violet" },
] as const;

// Category colors for folder cards (iOS-style two-tone design)
export const CATEGORY_COLORS = {
	projects: {
		bg: "bg-coral",
		backBg: "bg-coral/70",
		backText: "text-coral/70",
		hover: "hover:bg-coral/90",
		text: "text-white",
		label: "Projects",
	},
	learning: {
		bg: "bg-violet",
		backBg: "bg-violet/70",
		backText: "text-violet/70",
		hover: "hover:bg-violet/90",
		text: "text-white",
		label: "Learning",
	},
	life: {
		bg: "bg-teal-500",
		backBg: "bg-teal-500/70",
		backText: "text-teal-500/70",
		hover: "hover:bg-teal-500/90",
		text: "text-white",
		label: "Life",
	},
} as const;

export type Category = keyof typeof CATEGORY_COLORS;

// Get a deterministic pastel color based on content id
export function getPastelColor(id: string): (typeof PASTEL_BACKGROUNDS)[number] {
	let hash = 0;
	for (let i = 0; i < id.length; i++) {
		hash = (hash << 5) - hash + id.charCodeAt(i);
		hash = hash & hash;
	}
	const index = Math.abs(hash) % PASTEL_BACKGROUNDS.length;
	// biome-ignore lint/style/noNonNullAssertion: index is always valid due to modulo
	return PASTEL_BACKGROUNDS[index]!;
}

// Get combined class string for a pastel background
export function getPastelClasses(id: string): string {
	const color = getPastelColor(id);
	return `${color.bg} ${color.darkBg}`;
}
