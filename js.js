let urlPoke = "https://pokeapi.co/api/v2/pokemon?limit=39&offset=0";

document.getElementById("fetch-button").addEventListener("click", () => {
  fetch(urlPoke)
    .then((response) => response.json())
    .then((data) => {
      const container = document.querySelector("#pokemon-container");
      container.innerHTML = "";

      data.results.forEach((pokemon) => {
        fetch(pokemon.url)
          .then((response) => response.json())
          .then((pokemon) => {
            const img = document.createElement("img");
            img.src = pokemon.sprites.front_default;
            img.alt = pokemon.name;
            container.appendChild(img);
          });
      });
    })
    .catch((error) => {
      console.error("Error fetching Pokémon data:", error);
    });
});
