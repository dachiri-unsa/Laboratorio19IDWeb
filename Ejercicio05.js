const pokemonPikachu = async () => {
    try {
        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
        if (!respuesta.ok) {
            throw new Error("Ocurrio un error al obtener el API");
        }
        const datos = await respuesta.json();
        console.log("Pokemon: Pikachu");
        console.log("Peso: "+datos.weight);
        console.log("Altura: "+datos.height);
    }
    catch (error) {
        console.log(error.message);
    }
}
pokemonPikachu();
