console.log("JS funcionando!");

const pokemonName = document.querySelector('.pokemon_name');
const pokemonNumber = document.querySelector('.pokemon_number');
const pokemonImage = document.querySelector('.pokemon_img');

const form = document.querySelector('.form');
const input = document.querySelector('.input_search');

const infoName = document.querySelector('#info_name');
const infoNumber = document.querySelector('#info_number');
const infoType = document.querySelector('#info_type');
const infoHeight = document.querySelector('#info_height');
const infoWeight = document.querySelector('#info_weight');
const infoAbilities = document.querySelector('#info_abilities');

const sons = {
    bulbasaur: "./sons/bulbasaur.mp3.mp3",
    charmander: "./sons/charmander.mp3.mp3",
    eevee: "./sons/eevee.mp3.mp3",
    pikachu: "./sons/pikachu.mp3.mp3"
};

// pega o pokemon da URL
const params = new URLSearchParams(window.location.search);
const pokemonParam = params.get("pokemon");

// função principal
async function carregarPokemon(pokemon) {

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

    if (!response.ok) {
        alert("Pokémon não encontrado!");
        return;
    }

    const data = await response.json();

    pokemonName.textContent = data.name;
    pokemonNumber.textContent = data.id;

    infoName.textContent = data.name;
    infoNumber.textContent = "#" + data.id;

    let tipos = data.types.map(t => t.type.name).join(" / ");
    infoType.textContent = tipos;

    infoHeight.textContent = (data.height / 10) + " m";
    infoWeight.textContent = (data.weight / 10) + " kg";
    const habilidades = data.abilities
    .map(h => h.ability.name)
    .join(" / ");

    infoAbilities.textContent = habilidades;

    pokemonImage.src = data.sprites.other['official-artwork'].front_default;

    if (sons[data.name]) {
        const audio = new Audio(sons[data.name]);
        audio.volume = 0.7;
        audio.play();
    }
}

// FORM ÚNICO (sem duplicação)
if (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const pokemon = input.value.toLowerCase().trim();

        // sempre vai pro pokemon.html
        window.location.href = `pokemon.html?pokemon=${pokemon}`;
    });
}

// se veio da URL
if (pokemonParam) {
    input.value = pokemonParam;
    carregarPokemon(pokemonParam);
}

const pokemonGrid = document.querySelector("#pokemon-grid");

async function carregarListaPokemons() {

    if (!pokemonGrid) return;

    const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
    );

    const data = await response.json();

    data.results.forEach(async (pokemon) => {

        const detalhes = await fetch(pokemon.url);
        const poke = await detalhes.json();

        const card = document.createElement("li");
        card.classList.add("pokemon-card");

        card.innerHTML = `
            <a href="pokemon.html?pokemon=${poke.name}">
                <img
                    src="${poke.sprites.other['official-artwork'].front_default}"
                    alt="${poke.name}">
            </a>

            <span class="pokemon-number">
                #${String(poke.id).padStart(3, "0")}
            </span>

            <h3>${poke.name}</h3>
        `;

        pokemonGrid.appendChild(card);
    });
}

carregarListaPokemons();