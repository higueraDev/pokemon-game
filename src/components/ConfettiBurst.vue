<script>
const COLORS = ["#facc15", "#22c55e", "#3b82f6", "#ec4899", "#f97316", "#a855f7"];

export default {
	props: {
		count: { type: Number, default: 40 },
	},
	computed: {
		pieces() {
			return Array.from({ length: this.count }, (_, i) => {
				const angle = Math.random() * Math.PI * 2;
				const distance = 120 + Math.random() * 180;
				return {
					id: i,
					style: {
						"--x": `${Math.cos(angle) * distance}px`,
						"--y": `${Math.sin(angle) * distance - 80}px`,
						"--r": `${Math.random() * 720 - 360}deg`,
						background: COLORS[i % COLORS.length],
						width: `${6 + Math.random() * 8}px`,
						height: `${8 + Math.random() * 10}px`,
						borderRadius: i % 3 === 0 ? "50%" : "2px",
						animationDelay: `${Math.random() * 120}ms`,
					},
				};
			});
		},
	},
};
</script>

<template>
	<div class="confetti" aria-hidden="true">
		<span v-for="p in pieces" :key="p.id" :style="p.style"></span>
	</div>
</template>

<style scoped>
.confetti {
	position: absolute;
	top: 38%;
	left: 50%;
	width: 0;
	height: 0;
	pointer-events: none;
	z-index: 5;
}

span {
	position: absolute;
	opacity: 0;
	animation: burst 1.3s cubic-bezier(0.15, 0.7, 0.3, 1) forwards;
}

@keyframes burst {
	0% { opacity: 1; transform: translate(0, 0) rotate(0); }
	70% { opacity: 1; }
	100% {
		opacity: 0;
		transform: translate(var(--x), calc(var(--y) + 160px)) rotate(var(--r));
	}
}
</style>
