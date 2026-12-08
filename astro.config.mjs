// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMediaGroups from './src/plugins/remark-media-groups.mjs';
import { siteRepository } from './src/data/siteRepository.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://camokas.github.io',
	base: siteRepository.base,
	trailingSlash: 'always',
	output: 'static',
	redirects: {
		'/projects/motiondesign/lumera-serum-animation/': `${siteRepository.base}projects/3dmodeling/lumera-serum-animation/`,
		'/projects/motiondesign/tws-earphones-product-animation/': `${siteRepository.base}projects/3dmodeling/tws-earphones-product-animation/`,
		'/projects/motiondesign/voltra-energy-drink-animation/': `${siteRepository.base}projects/3dmodeling/voltra-energy-drink-animation/`,
	},
	security: {
		csp: {
			algorithm: 'SHA-384',
			directives: [
				"default-src 'self'",
				"base-uri 'none'",
				"object-src 'none'",
				"form-action 'none'",
				"frame-src 'self'",
				// GLTFLoader reads embedded GLB textures via fetch(blob:...).
				"connect-src 'self' blob: https://api.github.com",
				"font-src 'self'",
				"img-src 'self' data: blob:",
				"media-src 'self' https: blob:",
				"worker-src 'self' blob:",
				"manifest-src 'self'",
				"upgrade-insecure-requests",
			],
			styleDirective: {
				resources: [
					{ resource: "'self'", kind: 'element' },
					{ resource: "'unsafe-inline'", kind: 'attribute' },
				],
			},
		},
	},
	markdown: { processor: unified({ remarkPlugins: [remarkMediaGroups] }) },
	integrations: [mdx()],
});
