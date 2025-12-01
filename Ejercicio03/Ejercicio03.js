const idPoke = parseInt(prompt("Ingrese el ID del pokemon: "));
async function mostrarPokemonID(idPoke) {
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${idPoke}`);
    const datos = await respuesta.json();
    console.log("El nombre del pokemon es: "+datos.name);
}
mostrarPokemonID(idPoke);
