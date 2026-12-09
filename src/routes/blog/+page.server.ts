import type { Post } from '$lib/types';
import { getLocale } from '$lib/paraglide/runtime.js';

export async function load() {
	const locale = getLocale();
	const paths = import.meta.glob('/src/content/*.md', { eager: true });
	const posts: Post[] = [];

	for (const path in paths) {
		const file = paths[path];
		const fileName = path.split('/').at(-1)?.replace(/\.md$/, '');
		if (!fileName) continue;
		const isGreekPost = fileName.endsWith('.el');
		const slug = isGreekPost ? fileName.slice(0, -3) : fileName;

		if (
			file &&
			typeof file === 'object' &&
			'metadata' in file &&
			slug &&
			isGreekPost === (locale === 'el')
		) {
			const metadata = file.metadata as Omit<Post, 'slug'>;
			const post = { ...metadata, slug } satisfies Post;
			post.published && posts.push(post);
		}
	}

	posts.sort((first, second) => new Date(second.date).getTime() - new Date(first.date).getTime());
	return { posts };
}
