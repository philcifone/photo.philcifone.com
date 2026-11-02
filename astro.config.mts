import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';

// The old standalone /collections pages now live in the homepage gallery
const { collections } = yaml.load(readFileSync('./src/gallery/gallery.yaml', 'utf8')) as {
	collections: { id: string }[];
};
const collectionRedirects = Object.fromEntries([
	['/collections', '/#gallery'],
	...collections.map(({ id }) => [`/collections/${id}`, `/#gallery/${id}`]),
]);

// Old pages from earlier versions of the site
const pageRedirects = {
	'/media-and-press': '/cv',
};

// https://astro.build/config
export default defineConfig({
	site: 'https://photo.philcifone.com',
	redirects: { ...collectionRedirects, ...pageRedirects },
	vite: {
		plugins: [tailwindcss()],
	},
});
