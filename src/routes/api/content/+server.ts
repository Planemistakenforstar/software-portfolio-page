import { json } from '@sveltejs/kit';
import type { Post } from '$lib/types';
import { getLocale } from '$lib/paraglide/runtime.js';

export const prerender = true;

async function getPosts() {
	const locale = getLocale();
	let posts: Post[] = [];

	const paths = import.meta.glob('/src/content/*.md', { eager: true });
	// console.log('paths', paths);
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

	posts = posts.sort(
		(first, second) => new Date(second.date).getTime() - new Date(first.date).getTime()
	);

	return posts;
}

export async function GET() {
	const posts = await getPosts();
	return json(posts);
}
