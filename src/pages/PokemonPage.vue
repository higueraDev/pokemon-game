<script>
import PokemonPicture from "@/components/PokemonPicture.vue";
import PokemonOptions from "@/components/PokemonOptions.vue";
import ConfettiBurst from "@/components/ConfettiBurst.vue";
import getPokemonOptions from "@/helpers/getPokemonOptions";

const BEST_KEY = "pokemon-game:best-streak";

const readBest = () => {
	try {
		return Number(localStorage.getItem(BEST_KEY)) || 0;
	} catch {
		return 0;
	}
};

export default {
	components: { PokemonPicture, PokemonOptions, ConfettiBurst },
	data() {
		return {
			pokemonArr: [],
			pokemon: null,
			showPokemon: false,
			showAnswer: false,
			message: "",
			selectedId: null,
			isCorrect: false,
			score: 0,
			streak: 0,
			bestStreak: readBest(),
			round: 0,
			error: false,
		};
	},
	mounted() {
		this.mixPokemonArr();
		window.addEventListener("keydown", this.onKey);
	},
	beforeUnmount() {
		window.removeEventListener("keydown", this.onKey);
	},
	computed: {
		pokemonName() {
			return this.pokemon ? this.capitalize(this.pokemon.name) : "";
		},
	},
	methods: {
		capitalize(name) {
			return name.charAt(0).toUpperCase() + name.slice(1);
		},
		async mixPokemonArr() {
			this.error = false;
			try {
				this.pokemonArr = await getPokemonOptions();
			} catch {
				this.error = true;
				return;
			}
			if (!this.pokemonArr.length) return;
			const randomInteger = Math.floor(Math.random() * this.pokemonArr.length);
			this.pokemon = this.pokemonArr[randomInteger];
			this.round++;
		},
		checkAnswer(id) {
			if (this.showAnswer || !this.pokemon) return;
			this.selectedId = id;
			this.showPokemon = true;
			this.isCorrect = id == this.pokemon.id;
			if (this.isCorrect) {
				this.streak++;
				this.score += 10 + Math.min(this.streak - 1, 5) * 2;
				if (this.streak > this.bestStreak) {
					this.bestStreak = this.streak;
					try {
						localStorage.setItem(BEST_KEY, String(this.bestStreak));
					} catch {
						/* storage unavailable: keep best in memory only */
					}
				}
				this.message = `¡Correcto! Es ${this.pokemonName}`;
			} else {
				this.streak = 0;
				this.message = `¡Oops! Era ${this.pokemonName}...`;
			}
			this.showAnswer = true;
		},
		newGame() {
			this.pokemon = null;
			this.showPokemon = false;
			this.showAnswer = false;
			this.selectedId = null;
			this.mixPokemonArr();
		},
		onKey(e) {
			if (!this.pokemon) return;
			if (this.showAnswer && (e.key === "Enter" || e.key === " ")) {
				e.preventDefault();
				this.newGame();
				return;
			}
			const n = Number(e.key);
			if (!this.showAnswer && n >= 1 && n <= this.pokemonArr.length) {
				this.checkAnswer(this.pokemonArr[n - 1].id);
			}
		},
	},
};
</script>

<template>
	<section class="card" :class="{ shake: showAnswer && !isCorrect }">
		<header class="topbar">
			<div class="chip" title="Puntos">
				<span aria-hidden="true">⭐</span>
				<strong :key="score" class="bump">{{ score }}</strong>
			</div>
			<div class="chip" :class="{ hot: streak >= 3 }" title="Racha">
				<span aria-hidden="true">🔥</span>
				<strong :key="streak" class="bump">{{ streak }}</strong>
			</div>
			<div class="chip" title="Mejor racha">
				<span aria-hidden="true">🏆</span>
				<strong>{{ bestStreak }}</strong>
			</div>
		</header>

		<div v-if="error" class="loading">
			<h1>No pudimos cargar los Pokémon 😢</h1>
			<button class="next" @click="mixPokemonArr">Reintentar</button>
		</div>

		<div v-else-if="!pokemon" class="loading">
			<div class="dots" aria-hidden="true"><span></span><span></span><span></span></div>
			<h1>Buscando un Pokémon...</h1>
		</div>

		<div v-else :key="`round-${round}`" class="round">
			<h1 class="title">
				¿Quién es este <span class="highlight">Pokémon</span>?
			</h1>
			<PokemonPicture
				data-testid="pokemonPicture"
				:showPokemon="showPokemon"
				:pokemonId="pokemon.id"
			></PokemonPicture>
			<PokemonOptions
				data-testid="pokemonOptions"
				@selection="checkAnswer"
				:pokemons="pokemonArr"
				:answered="showAnswer"
				:selectedId="selectedId"
				:correctId="pokemon.id"
			></PokemonOptions>

			<Transition name="result">
				<div v-if="showAnswer" class="result" :class="isCorrect ? 'good' : 'bad'">
					<h2>{{ message }}</h2>
					<button class="next" @click="newGame">Siguiente Pokémon ➜</button>
					<p class="hint">o presiona Enter</p>
				</div>
			</Transition>
			<p v-if="!showAnswer" class="hint">Tip: usa las teclas 1–4 para responder</p>

			<ConfettiBurst v-if="showAnswer && isCorrect" />
		</div>
	</section>
</template>

<style scoped>
.card {
	position: relative;
	width: min(600px, 100%);
	background: var(--card);
	border: 4px solid var(--ink);
	border-radius: var(--radius);
	box-shadow: 0 14px 0 var(--ink), 0 30px 60px rgba(30, 27, 75, 0.35);
	padding: 18px 22px 26px;
	animation: slideUp 0.5s ease both;
}

.card.shake {
	animation: shake 0.45s ease;
}

.topbar {
	display: flex;
	justify-content: center;
	gap: 10px;
	flex-wrap: wrap;
}

.chip {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 6px 14px;
	border-radius: 999px;
	background: #eef2ff;
	border: 2px solid var(--ink);
	font-size: 1rem;
	transition: background-color 0.3s;
}

.chip.hot {
	background: #ffedd5;
}

.chip.hot span {
	display: inline-block;
	animation: floatY 0.8s ease-in-out infinite;
}

.bump {
	display: inline-block;
	min-width: 1.2em;
	animation: bump 0.4s ease;
}

.title {
	margin: 18px 0 0;
	font-size: clamp(1.5rem, 5vw, 2.1rem);
	line-height: 1.15;
	animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

.highlight {
	display: inline-block;
	padding: 0 10px;
	background: var(--accent);
	border-radius: 10px;
	transform: rotate(-3deg);
}

.loading {
	padding: 70px 0 60px;
}

.loading h1 {
	font-size: 1.4rem;
	color: var(--ink-soft);
}

.dots {
	display: flex;
	justify-content: center;
	gap: 10px;
}

.dots span {
	width: 16px;
	height: 16px;
	border-radius: 50%;
	background: var(--bg-2);
	animation: floatY 0.9s ease-in-out infinite;
}
.dots span:nth-child(2) {
	animation-delay: 0.15s;
	background: var(--bg-3);
}
.dots span:nth-child(3) {
	animation-delay: 0.3s;
	background: var(--accent);
}

.result {
	margin-top: 18px;
	padding: 14px 16px 6px;
	border-radius: 16px;
}

.result.good {
	background: var(--good-soft);
}
.result.bad {
	background: var(--bad-soft);
}

.result h2 {
	margin: 0 0 12px;
	font-size: 1.5rem;
}

.next {
	border: 3px solid var(--ink);
	border-radius: 999px;
	padding: 12px 26px;
	font-size: 1.1rem;
	font-weight: 700;
	background: var(--accent);
	color: var(--ink);
	cursor: pointer;
	box-shadow: 0 8px 0 var(--accent-ink);
	animation: pulse 1.6s ease-in-out infinite;
}

.next:hover {
	filter: brightness(1.05);
}

.next:active {
	transform: translateY(5px);
	box-shadow: 0 3px 0 var(--accent-ink);
	animation: none;
}

.next:focus-visible {
	outline: 4px solid var(--bg-1);
	outline-offset: 3px;
}

.hint {
	margin: 10px 0 0;
	font-size: 0.85rem;
	color: var(--ink-soft);
}

.result-enter-active {
	animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.result-leave-active {
	transition: opacity 0.15s;
}
.result-leave-to {
	opacity: 0;
}
</style>
