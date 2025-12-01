const urlCharizard = async () => {
    try {
        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/charizard");
        if (!respuesta.ok) {
            throw new Error("Ocurrio un error al obtener el API");
        }
        const datos = await respuesta.json();
        console.log("La url de imagen defauld es: ");
        console.log(datos.sprites.front_default);
    }
    catch (error) {
        console.log(error.message);
    }
}
urlCharizard();
