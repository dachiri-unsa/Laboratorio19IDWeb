const form = document.getElementById("formulario");
const inputID = document.getElementById("idIngresado");
const tarjeta = document.querySelector(".tarjeta");
form.addEventListener("submit", async(e) => {
    e.preventDefault();
    tarjeta.textContent = "Cargando..."
    const id = inputID.value;
    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if (!respuesta.ok){
            throw new Error("Error al obtener el ID del pokemon");
        }
        const datos = await respuesta.json();
        const habilidades = datos.abilities.map(h => h.ability.name).join(", ");
        const tipos = datos.types.map(t => t.type.name).join(", ");
        tarjeta.innerHTML = `
        <h2>${datos.name.toUpperCase()}</h2>
        <img src="${datos.sprites.front_default}" alt="${DataTransfer.name}">
        <p><strong>ID: </strong></p>${id}
        <p><strong>Peso: </strong></p>${datos.weight}
        <p><strong>Altura: </strong></p>${datos.height}
        <p><strong>Habilidades: </strong></p>${habilidades}
        <p><strong>Tipos: </strong></p>  ${tipos}
        `
    }
    catch (error) {
        console.log(error.message);
        tarjeta.innerHTML = `
        <p><strong>Error al buscar el pokemon</strong></p>`
    }
});
