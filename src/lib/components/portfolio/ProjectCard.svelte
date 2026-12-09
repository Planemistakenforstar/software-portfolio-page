<script lang="ts">
	import { marked } from 'marked';
	import Badge from '../ui/badge/badge.svelte';

	
	interface Props {
		class?: string;
		title: string;
		href?: string;
		description: string;
		dates: string;
		tags: readonly string[];
		link?: string;
		image?: string;
		video?: string;
		links?: { icon: any; type: string; href: string }[];
	}

	let {
		class: _class = '',
		title,
		href = '',
		description,
		dates,
		tags,
		link = '',
		image = '',
		video = '',
		links = []
	}: Props = $props();
</script>

<!-- Card -->
<div
	class="flex h-full flex-col overflow-hidden border transition-all duration-300 ease-out hover:shadow-lg rounded-lg bg-card text-card-foreground p-5"
>
	<a href={href || '#'} class="cursor-pointer flex justify-center">
		{#if video}
			<video
				class="pointer-events-none mx-auto h-40 object-cover object-top"
				src={video}
				autoplay
				loop
				muted
			></video>
		{:else}
			<img class="h-40 overflow-hidden object-cover object-top" src={image} alt={title} />
		{/if}
	</a>
	<!-- Card Header -->
	<div class="pt-3 px-2 flex flex-col">
		<div class="space-y-1">
			<!-- Card Title -->
			<div class="mt-1 text-base">{title}</div>
			<time class="font-sans text-xs">{dates}</time>
			<div class="hidden font-sans text-xs underline print:visible">
				{link?.replace('https://', '').replace('www.', '').replace('/', '')}
			</div>
			<div
				class="prose dark:prose-invert max-w-full text-pretty font-sans text-xs text-muted-foreground"
			>
				{@html marked(description)}
			</div>
		</div>
	</div>
	<!-- Card Content -->
	<div class="mt-auto flex flex-col px-2 text-pretty font-sans text-sm text-muted-foreground">
		{#if tags && tags.length > 0}
			<div class="mt-2 flex flex-wrap gap-1">
				{#each tags as tag}
					<Badge class="rounded-[4px] px-1 py-0 text-[10px]" variant="secondary">
						{tag}
					</Badge>
				{/each}
			</div>
		{/if}
	</div>
	<!-- Card Footer -->
	<div class="px-2 pb-2 flex items-center pt-2">
		{#if links && links.length > 0}
			<div class="flex flex-row flex-wrap items-start gap-1">
				{#each links as link}
					<a href={link?.href} target="_blank">
						<Badge class="flex gap-1 px-2 py-1 text-[10px] items-center justify-center">
							<!-- {link.icon} -->
							<link.icon class="size-3 mb-px" strokeWidth={1.6} />
							{link.type}
						</Badge>
					</a>
				{/each}
			</div>
		{/if}
	</div>
</div>
