import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'portfolio',
		compatibilityDate: '2025-11-08',
		compatibilityFlags: ['nodejs_compat'],
		workersDev: false,
		previewUrls: false,
		observability: {
			enabled: false,
		},
		domains: ['killbasa.com'],
	},
});
