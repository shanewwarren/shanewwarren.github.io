import { type CollectionEntry, getCollection } from "astro:content";
import type { Category } from "@/utils/cardColors";

/** filter out draft posts based on the environment */
export async function getAllPosts(): Promise<CollectionEntry<"post">[]> {
	return await getCollection("post", ({ data }) => {
		return import.meta.env.PROD ? !data.draft : true;
	});
}

/** Get posts filtered by category */
export function getPostsByCategory(
	posts: CollectionEntry<"post">[],
	category: Category,
): CollectionEntry<"post">[] {
	return posts.filter((p) => p.data.category === category);
}

/** Get all categories with their post counts */
export function getCategoriesWithCount(
	posts: CollectionEntry<"post">[],
): { name: Category; count: number; label: string }[] {
	const categories: Category[] = ["projects", "learning", "life"];
	const labels: Record<Category, string> = {
		projects: "Projects",
		learning: "Learning",
		life: "Life",
	};

	return categories.map((name) => ({
		name,
		count: posts.filter((p) => p.data.category === name).length,
		label: labels[name],
	}));
}

/** Get tag metadata by tag name */
export async function getTagMeta(tag: string): Promise<CollectionEntry<"tag"> | undefined> {
	const tagEntries = await getCollection("tag", (entry) => {
		return entry.id === tag;
	});
	return tagEntries[0];
}

/** groups posts by year (based on option siteConfig.sortPostsByUpdatedDate), using the year as the key
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 */
export function groupPostsByYear(posts: CollectionEntry<"post">[]) {
	return posts.reduce<Record<string, CollectionEntry<"post">[]>>((acc, post) => {
		const year = post.data.publishDate.getFullYear().toString();
		if (!acc[year]) {
			acc[year] = [];
		}
		acc[year].push(post);
		return acc;
	}, {});
}

/** returns all tags created from posts (inc duplicate tags)
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *  */
export function getAllTags(posts: CollectionEntry<"post">[]) {
	return posts.flatMap((post) => [...post.data.tags]);
}

/** returns all unique tags created from posts
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *  */
export function getUniqueTags(posts: CollectionEntry<"post">[]) {
	return [...new Set(getAllTags(posts))];
}

/** returns a count of each unique tag - [[tagName, count], ...]
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *  */
export function getUniqueTagsWithCount(posts: CollectionEntry<"post">[]): [string, number][] {
	return [
		...getAllTags(posts).reduce(
			(acc, t) => acc.set(t, (acc.get(t) ?? 0) + 1),
			new Map<string, number>(),
		),
	].sort((a, b) => b[1] - a[1]);
}

/** Get related posts based on shared tags
 *  Returns posts that share at least one tag with the current post,
 *  sorted by number of shared tags (most relevant first).
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 */
export function getRelatedPosts(
	currentPost: CollectionEntry<"post">,
	allPosts: CollectionEntry<"post">[],
	limit = 3,
): CollectionEntry<"post">[] {
	const currentTags = new Set(currentPost.data.tags ?? []);

	if (currentTags.size === 0) return [];

	const postsWithScore = allPosts
		.filter((post) => post.id !== currentPost.id)
		.map((post) => {
			const postTags = post.data.tags ?? [];
			const sharedTagCount = postTags.filter((tag) => currentTags.has(tag)).length;
			return { post, sharedTagCount };
		})
		.filter(({ sharedTagCount }) => sharedTagCount > 0)
		.sort((a, b) => b.sharedTagCount - a.sharedTagCount);

	return postsWithScore.slice(0, limit).map(({ post }) => post);
}

/** Get adjacent posts (previous and next) by publish date
 *  Returns the posts immediately before (older) and after (newer) the current post.
 *  Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 */
export function getAdjacentPosts(
	currentPost: CollectionEntry<"post">,
	allPosts: CollectionEntry<"post">[],
): { prev: CollectionEntry<"post"> | null; next: CollectionEntry<"post"> | null } {
	// Sort by publishDate descending (newest first)
	const sortedPosts = [...allPosts].sort(
		(a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime(),
	);

	const currentIndex = sortedPosts.findIndex((post) => post.id === currentPost.id);

	if (currentIndex === -1) {
		return { prev: null, next: null };
	}

	// Previous is older (higher index), Next is newer (lower index)
	const prev = currentIndex < sortedPosts.length - 1 ? sortedPosts[currentIndex + 1] ?? null : null;
	const next = currentIndex > 0 ? sortedPosts[currentIndex - 1] ?? null : null;

	return { prev, next };
}
