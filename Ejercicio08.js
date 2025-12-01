const aleatorio898 = () => parseInt(Math.random()*898) + 1;
const pokemonAleatorio = async () => {
    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${aleatorio898()}`);
        if (!respuesta.ok) {
            throw new Error("Error al obtener el API.");
        }
        const datos = await respuesta.json();
        console.log("El pokemon obtenido es: "+datos.name);
        console.log("Peso: "+datos.weight);
        console.log("Altura: "+datos.height);
    }
    catch (error) {
        console.log(error.message);
    }
}
pokemonAleatorio();
