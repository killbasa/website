import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'portfolio',
		compatibilityDate: '2026-12-16',
		workersDev: false,
		previewUrls: false,
		observability: {
			enabled: false,
		},
		domains: ['killbasa.com'],
	},
});
