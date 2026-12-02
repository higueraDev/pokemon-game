import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig(({ command, isPreview }) => ({
	base: command === "build" || isPreview ? "/pokemon-game/" : "/",
	plugins: [vue()],
	resolve: {
		alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
		extensions: [".mjs", ".js", ".json", ".vue"],
	},
	test: {
		environment: "jsdom",
		globals: true,
		include: ["tests/unit/**/*.spec.js"],
	},
}));
