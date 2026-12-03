<template>
	<div class="bubbles" aria-hidden="true">
		<span v-for="n in 12" :key="n" :style="bubbleStyle(n)"></span>
	</div>
	<main class="stage">
		<PokemonPage></PokemonPage>
	</main>
</template>

<script>
import PokemonPage from "./pages/PokemonPage.vue";

export default {
	name: "App",
	components: {
		PokemonPage,
	},
	methods: {
		// Deterministic pseudo-random layout so bubbles don't jump between renders
		bubbleStyle(n) {
			const seed = (n * 9301 + 49297) % 233280;
			const r = seed / 233280;
			return {
				left: `${(n * 83) % 100}%`,
				width: `${30 + r * 90}px`,
				height: `${30 + r * 90}px`,
				animationDuration: `${14 + r * 16}s`,
				animationDelay: `-${r * 20}s`,
			};
		},
	},
};
</script>

<style>
#app {
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
	text-align: center;
	min-height: 100vh;
	position: relative;
}

.stage {
	position: relative;
	z-index: 1;
	display: flex;
	justify-content: center;
	padding: 32px 16px 48px;
}

.bubbles {
	position: fixed;
	inset: 0;
	overflow: hidden;
	pointer-events: none;
	z-index: 0;
}

.bubbles span {
	position: absolute;
	bottom: -140px;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.12);
	border: 2px solid rgba(255, 255, 255, 0.18);
	animation: rise linear infinite;
}

@keyframes rise {
	from { transform: translateY(0) scale(1); opacity: 0; }
	10% { opacity: 1; }
	to { transform: translateY(-120vh) scale(1.3); opacity: 0; }
}
</style>
