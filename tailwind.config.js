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
			fontFamily: {
				sans: ['Young Serif', 'serif'],
				serif: ['Young Serif', 'serif'],
				mono: ['Courier Prime', 'Courier New', 'monospace'],
			},
			// Gruvbox dark
			colors: {
				gb: {
					bg: '#282828',
					bg1: '#3c3836',
					fg: '#ebdbb2',
					green: '#98971a',
					'green-bright': '#b8bb26',
					gray: '#928374',
					yellow: '#d79921',
				},
			},
		},
	},
};
