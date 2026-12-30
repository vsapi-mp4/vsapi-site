import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Vsapi",
	subtitle: "creator site",
	description: "Videos, bonus content, OSTs, and other extras from Vsapi.",
	lang: "en", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 245, // Default hue for the theme color, from 0 to 360. e.g. red: 0, teal: 200, cyan: 250, pink: 345
		fixed: false, // Hide the theme color picker for visitors
	},
	banner: {
		enable: true,
		src: "assets/images/banner.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		blendWithThemeBackground: true, // Blend black pixels with the dark-theme background and white pixels with the light-theme background in both themes
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		{
			src: "/favicon/vsapi.svg", // Path of the favicon, relative to the /public directory
		},
		{
			src: "/favicon/favicon-32.png",
			sizes: "32x32",
		},
		{
			src: "/favicon/favicon-192.png",
			sizes: "192x192",
		},
		{
			src: "/favicon/apple-touch-icon.png",
			sizes: "180x180",
			rel: "apple-touch-icon",
		},
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/vsapi-mp4", // Internal links should not include the base path, as it is automatically added
			external: true, // Show an external link icon and will open in a new tab
		},
		{
			name: "YouTube",
			url: "https://youtube.com/@vsapi.mp4", // Internal links should not include the base path, as it is automatically added
			external: true, // Show an external link icon and will open in a new tab
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/vsapi.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Vsapi",
	bio: "70 65 72 20 61 73 70 65 72 61 20 61 64 20 61 73 74 72 61",
	links: [
		{
			name: "YouTube",
			icon: "mdi:youtube", // Visit https://icones.js.org/ for icon codes
			// You will need to install the corresponding icon set if it's not already included
			// `pnpm add @iconify-json/<icon-set-name>`
			url: "https://youtube.com/@vsapi.mp4",
		},
		{
			name: "Telegram",
			icon: "cbi:telegram",
			url: "https://t.me/vsapi_mp4",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/vsapi-mp4",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
