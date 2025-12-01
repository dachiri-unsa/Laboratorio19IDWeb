const listar20pokemon = async () => {
    try {
        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        if (!respuesta.ok) {
            throw new Error("Error al obtener el API.");
        }
        const datos = await respuesta.json();
        const pokemones = datos.results;
        console.log("Lista de pokemones (1-20)");
        pokemones.forEach(element => {
            console.log("-"+element.name);
        });
    }
    catch (error) {
        console.log(error.message);
    }
}
listar20pokemon();
