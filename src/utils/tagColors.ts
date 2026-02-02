const TAG_STYLES = [
	"bg-teal/10 text-teal hover:bg-teal/20",
	"bg-coral/10 text-coral hover:bg-coral/20",
	"bg-amber/10 text-amber hover:bg-amber/20",
	"bg-violet/10 text-violet hover:bg-violet/20",
	"bg-sage/10 text-sage hover:bg-sage/20",
] as const;

export function getTagColorClasses(tag: string): string {
	let hash = 0;
	for (let i = 0; i < tag.length; i++) {
		hash = tag.charCodeAt(i) + ((hash << 5) - hash);
	}
	const index = Math.abs(hash) % TAG_STYLES.length;
	return TAG_STYLES[index] ?? TAG_STYLES[0];
}
