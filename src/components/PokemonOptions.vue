<script>
export default {
	props: {
		pokemons: {
			type: Array,
			required: true,
		},
		answered: {
			type: Boolean,
			default: false,
		},
		selectedId: {
			type: Number,
			default: null,
		},
		correctId: {
			type: Number,
			default: null,
		},
	},
	emits: ["selection"],
	methods: {
		select(id) {
			if (this.answered) return;
			this.$emit("selection", id);
		},
		stateClass(id) {
			if (!this.answered) return null;
			if (id === this.correctId) return "correct";
			if (id === this.selectedId) return "wrong";
			return "dimmed";
		},
	},
};
</script>

<template>
	<div class="options-container">
		<ul>
			<li
				v-for="({ name, id }, index) in pokemons"
				:key="id"
				:class="stateClass(id)"
				:style="{ animationDelay: `${index * 70}ms` }"
				@click="select(id)"
			>
				<button type="button" :disabled="answered">
					<span class="key">{{ index + 1 }}</span>
					<span class="name">{{ name }}</span>
				</button>
			</li>
		</ul>
	</div>
</template>

<style scoped>
.options-container {
	display: flex;
	justify-content: center;
}

ul {
	list-style-type: none;
	padding: 0;
	margin: 8px 0 0;
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 14px;
	width: min(520px, 100%);
}

li {
	animation: slideUp 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

button {
	width: 100%;
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 14px 16px;
	border: 3px solid var(--ink);
	border-radius: 16px;
	background: #fff;
	color: var(--ink);
	font-size: 1.1rem;
	font-weight: 600;
	text-transform: capitalize;
	cursor: pointer;
	box-shadow: 0 6px 0 var(--ink);
	transition: transform 0.12s, box-shadow 0.12s, background-color 0.2s,
		opacity 0.3s;
}

button:not(:disabled):hover {
	transform: translateY(-3px) rotate(-1deg);
	box-shadow: 0 9px 0 var(--ink);
	background: #fef9c3;
}

button:not(:disabled):active {
	transform: translateY(4px);
	box-shadow: 0 2px 0 var(--ink);
}

button:focus-visible {
	outline: 4px solid var(--accent);
	outline-offset: 3px;
}

button:disabled {
	cursor: default;
}

.key {
	flex: none;
	display: grid;
	place-items: center;
	width: 30px;
	height: 30px;
	border-radius: 50%;
	background: var(--ink);
	color: #fff;
	font-size: 0.9rem;
}

.name {
	flex: 1;
	text-align: left;
	overflow-wrap: anywhere;
}

.correct button {
	background: var(--good-soft);
	border-color: var(--good);
	box-shadow: 0 6px 0 var(--good);
	animation: bump 0.45s ease;
}
.correct .key {
	background: var(--good);
}

.wrong button {
	background: var(--bad-soft);
	border-color: var(--bad);
	box-shadow: 0 6px 0 var(--bad);
	animation: shake 0.45s ease;
}
.wrong .key {
	background: var(--bad);
}

.dimmed button {
	opacity: 0.45;
}

@media (max-width: 420px) {
	ul {
		grid-template-columns: 1fr;
	}
}
</style>
