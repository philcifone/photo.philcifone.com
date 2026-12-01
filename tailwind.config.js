export default {
	prefix: '',
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			// The family's type standard, shared with philcifone.com and glitchRx:
			// Young Serif for headings, Outfit for text, Courier Prime for metadata.
			fontFamily: {
				sans: ['Outfit Variable', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
				serif: ['Young Serif', 'Georgia', 'serif'],
				mono: ['Courier Prime', 'Courier New', 'monospace'],
			},
			// Gruvbox dark, as philcifone.com's dark theme (www/src/styles/tokens.css).
			// Keep the two in step, and with the CSS variables in global.css.
			colors: {
				gb: {
					bg: '#1d2021', // page (apex --paper)
					bg1: '#3c3836', // buttons
					fg: '#ebdbb2', // text (apex --ink)
					green: '#98971a', // the accent (apex --accent)
					'green-bright': '#b8bb26',
					gray: '#a89984', // captions, metadata (apex --muted)
					rule: '#504945', // hairlines (apex --rule)
				},
			},
		},
	},
};
