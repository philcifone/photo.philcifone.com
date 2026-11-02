import type { ComponentProps } from 'astro/types';
import { Instagram, Mail } from 'lucide-astro';

export interface SocialLink {
	name: string;
	url: string;
	icon: typeof Instagram | typeof Mail;
}

export default {
	title: 'PC',
	favicon: 'favicon.ico',
	owner: 'Phil Cifone',
	profileImage: 'vb10294.webp',
	socialLinks: [
		{
			name: 'Instagram',
			url: 'https://www.instagram.com/philcifonephoto/',
			icon: Instagram,
		},
		{
			name: 'Email',
			url: 'mailto:phil@philcifone.com',
			icon: Mail,
		},
	],
};
