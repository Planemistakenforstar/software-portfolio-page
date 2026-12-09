import { error } from '@sveltejs/kit';
import { getLocale } from '$lib/paraglide/runtime.js';

export function entries() {
	return [{ slug: 'first-post' }, { slug: 'second-post' }];
}

export async function load({ params }) {
	const localeSuffix = getLocale() === 'el' ? '.el' : '';
	try {
		const post = await import(`../../../content/${params.slug}${localeSuffix}.md`);
		return {
			content: post.default,
			meta: post.metadata
		};
	} catch (e) {
		error(404, `Could not find ${params.slug}`);
	}
}
