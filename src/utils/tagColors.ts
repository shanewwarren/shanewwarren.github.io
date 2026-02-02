const TAG_STYLES = [
	"bg-teal/10 text-teal",
	"bg-coral/10 text-coral",
	"bg-amber/10 text-amber",
	"bg-violet/10 text-violet",
	"bg-sage/10 text-sage",
] as const;

export function getTagColorClasses(tag: string): string {
	let hash = 0;
	for (let i = 0; i < tag.length; i++) {
		hash = tag.charCodeAt(i) + ((hash << 5) - hash);
	}
	const index = Math.abs(hash) % TAG_STYLES.length;
	return TAG_STYLES[index] ?? TAG_STYLES[0];
}
