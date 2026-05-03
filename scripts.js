const container = document.getElementById("container");
const searchInput = document.querySelector("input[type='search']");

let characters = [];

async function fetchAllCharacters() {
  let url = "https://api.attackontitanapi.com/characters";
  let allCharacters = [];

  while (url) {
    const res = await fetch(url);
    const data = await res.json();
    allCharacters = [...allCharacters, ...data.results];
    url = data.info.next_page;
  }

  return allCharacters;
}

fetchAllCharacters()
  .then(data => {
    characters = data;
    renderCharacters(characters);
  })
  .catch(error => {
    container.innerHTML = "<p>Error cargando datos...</p>";
    console.error(error);
  });

function renderCharacters(data) {
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "<p>No se encontró ningún personaje.</p>";
    return;
  }

  data.forEach(character => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${character.name}</h3>
      <img src="${character.img || 'img/placeholder.png'}" alt="${character.name}">
      <div class="info">
        <p>Género: ${character.gender || "Desconocido"}</p>
        <p>Estado: ${character.status || "Desconocido"}</p>
        <p>Ocupación: ${character.occupation || "Desconocido"}</p>
        <p>Habilidad especial: ${character.species || "Desconocido"}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = characters.filter(character =>
    character.name.toLowerCase().includes(value)
  );

  renderCharacters(filtered);
});