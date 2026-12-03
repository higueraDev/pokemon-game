<script>
export default {
	props: {
		pokemonId: {
			type: Number,
			required: true,
		},
		showPokemon: {
			type: Boolean,
			required: true,
			default: false,
		},
	},
	data() {
		return { loaded: false };
	},
	watch: {
		pokemonId() {
			this.loaded = false;
		},
	},
	computed: {
		imgSrc() {
			return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${this.pokemonId}.svg`;
		},
	},
};
</script>

<template>
	<div class="pokemon-container" :class="{ revealed: showPokemon }">
		<div class="rays" aria-hidden="true"></div>
		<div class="glow" aria-hidden="true"></div>
		<img
			v-if="!showPokemon"
			class="hidden-pokemon"
			:class="{ loaded }"
			:src="imgSrc"
			alt="pokemón"
			@load="loaded = true"
		/>
		<img v-else class="fade-in reveal" :src="imgSrc" alt="pokemón" />
	</div>
</template>

<style scoped>
.pokemon-container {
	position: relative;
	height: 240px;
	display: grid;
	place-items: center;
	margin: 8px 0 4px;
}

.rays {
	position: absolute;
	width: 260px;
	height: 260px;
	border-radius: 50%;
	background: repeating-conic-gradient(
		from 0deg,
		rgba(250, 204, 21, 0.35) 0deg 10deg,
		transparent 10deg 30deg
	);
	mask: radial-gradient(circle, #000 35%, transparent 70%);
	-webkit-mask: radial-gradient(circle, #000 35%, transparent 70%);
	animation: spin 24s linear infinite;
	transition: opacity 0.4s;
	opacity: 0.55;
}

.revealed .rays {
	opacity: 1;
	animation-duration: 6s;
}

.glow {
	position: absolute;
	width: 170px;
	height: 170px;
	border-radius: 50%;
	background: radial-gradient(circle, #fef9c3 0%, rgba(254, 249, 195, 0) 70%);
}

img {
	position: relative;
	height: 200px;
	max-width: 90%;
	user-select: none;
	-webkit-user-drag: none;
	-webkit-user-select: none;
}

.hidden-pokemon {
	filter: brightness(0) drop-shadow(0 6px 0 rgba(30, 27, 75, 0.25));
	opacity: 0;
	transform: scale(0.6);
	transition: opacity 0.35s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.hidden-pokemon.loaded {
	opacity: 1;
	transform: scale(1);
	animation: floatY 3s ease-in-out 0.5s infinite;
}

.reveal {
	filter: drop-shadow(0 10px 12px rgba(30, 27, 75, 0.3));
	animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both,
		floatY 3s ease-in-out 0.6s infinite;
}
</style>
