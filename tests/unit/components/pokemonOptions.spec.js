import pokemonOptions from "@/components/PokemonOptions";
import { shallowMount } from "@vue/test-utils";
import { pokemons } from "../mocks/pokemons.mock";

describe("pokemonOptions component", () => {
	let wrapper;

	beforeEach(() => {
		wrapper = shallowMount(pokemonOptions, {
			props: {
				pokemons,
			},
		});
	});

	test("should match snapshot", () => {
		// expect(wrapper.html()).toMatchSnapshot();
		expect(wrapper.html()).toMatchInlineSnapshot(`
			"<div data-v-39189cb9="" class="options-container">
			  <ul data-v-39189cb9="">
			    <li data-v-39189cb9="" class="" style="animation-delay: 0ms;"><button data-v-39189cb9="" type="button"><span data-v-39189cb9="" class="key">1</span><span data-v-39189cb9="" class="name">bulbasaur</span></button></li>
			    <li data-v-39189cb9="" class="" style="animation-delay: 70ms;"><button data-v-39189cb9="" type="button"><span data-v-39189cb9="" class="key">2</span><span data-v-39189cb9="" class="name">ivysaur</span></button></li>
			    <li data-v-39189cb9="" class="" style="animation-delay: 140ms;"><button data-v-39189cb9="" type="button"><span data-v-39189cb9="" class="key">3</span><span data-v-39189cb9="" class="name">venusaur</span></button></li>
			    <li data-v-39189cb9="" class="" style="animation-delay: 210ms;"><button data-v-39189cb9="" type="button"><span data-v-39189cb9="" class="key">4</span><span data-v-39189cb9="" class="name">charmander</span></button></li>
			  </ul>
			</div>"
		`);
	});

	test("should show 4 options correctly", () => {
		const listItems = wrapper.findAll("li");
		expect(listItems.length).toBe(4);
		const [l1, l2, l3, l4] = listItems;
		expect(l1.find(".name").text()).toBe("bulbasaur");
		expect(l2.find(".name").text()).toBe("ivysaur");
		expect(l3.find(".name").text()).toBe("venusaur");
		expect(l4.find(".name").text()).toBe("charmander");
	});
	test("should not emit 'selection' once the round is answered", async () => {
		await wrapper.setProps({ answered: true, selectedId: 1, correctId: 2 });
		wrapper.find("li").trigger("click");
		expect(wrapper.emitted("selection")).toBeUndefined();
		const [l1, l2, l3] = wrapper.findAll("li");
		expect(l1.classes()).toContain("wrong");
		expect(l2.classes()).toContain("correct");
		expect(l3.classes()).toContain("dimmed");
	});
	test("should emit 'selection' custom-event with parameters on click event", () => {
		const listItems = wrapper.findAll("li");
		const [l1, l2, l3, l4] = listItems;
		l1.trigger("click");
		l2.trigger("click");
		l3.trigger("click");
		l4.trigger("click");
		expect(wrapper.emitted("selection").length).toBe(4);
		expect(wrapper.emitted("selection")).toEqual([[1], [2], [3], [4]]);
	});
});
