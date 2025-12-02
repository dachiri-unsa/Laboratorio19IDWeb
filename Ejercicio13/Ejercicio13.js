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
        tarjeta.innerHTML = `
        <h2>${datos.name.toUpperCase()}</h2>
        <img src="${datos.sprites.front_default}" alt="${datos.name}">
        <p><strong>ID: </strong></p>${id}`;
        for (const estadistica of datos.stats) {
            let cadena = `<p><strong>${estadistica.stat.name}: </strong>${estadistica.base_stat}</p>`;
            tarjeta.innerHTML += cadena;
        }
    }
    catch (error) {
        console.log(error.message);
        tarjeta.innerHTML = `
        <p><strong>Error al buscar el pokemon</strong></p>`
    }
});
