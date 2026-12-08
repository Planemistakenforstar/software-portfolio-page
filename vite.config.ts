import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  	base: '/software-portfolio-page/',
	plugins: [sveltekit()]
});
