/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
	darkMode: "class", // enables class-based dark mode toggle
	theme: {
		extend: {
			colors: {
				primary: "#0ea5e9", // Light blue for CTAs
				accent: "#14b8a6", // Teal for highlights
				background: "#0f172a", // Dark background for dark mode
			},
			fontFamily: {
				sans: ["Inter", "ui-sans-serif", "system-ui"], // Inter is modern & clean
			},
		},
	},
	plugins: [require("@tailwindcss/typography")],
};
