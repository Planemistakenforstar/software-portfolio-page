<script lang="ts">
	import type { Pathname } from '$app/types';
	import { resolve } from '$app/paths';
	import { formatDate } from '$lib/utils';
	import BlurFade from '$lib/components/magic/BlurFade.svelte';
	import { getLocale, localizeHref } from '$lib/paraglide/runtime.js';
	import { m } from '$lib/paraglide/messages.js';

	interface Props {
		data: any;
	}

	let { data }: Props = $props();
	let BLUR_FADE_DELAY = 0.04;
	
</script>

<svelte:head>
<title>{m.blog_title()}</title>
</svelte:head>

<BlurFade delay={BLUR_FADE_DELAY}>
<h1 class="mb-8 text-2xl font-medium tracking-tighter">{m.blog_title()}</h1>
</BlurFade>
<!-- Posts -->
<section>
	<ul class="posts">
		{#each data.posts as post, id}
			<li class="post">
				<BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.05}>
					<a
						class="mb-4 flex flex-col space-y-1"
						href={resolve(localizeHref(`/blog/${post.slug}`, { locale: getLocale() }) as Pathname)}
					>
						<div class="flex w-full flex-col">
							<p class="tracking-tight">{post.title}</p>
							<p class="h-6 text-xs text-muted-foreground">
								{formatDate(post.date, 'medium', getLocale())}
							</p>
						</div>
					</a>
				</BlurFade>
			</li>
		{/each}
	</ul>
</section>

<style>
	.posts {
		display: grid;
	}

	.post {
		max-inline-size: var(--size-content-3);
	}

	.post:not(:last-child) {
		border-bottom: 1px solid var(--border);
		padding-bottom: var(--size-7);
	}
</style>
