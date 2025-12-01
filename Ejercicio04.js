fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
    .then(res => res.json())
    .then(data => {
        console.log("Pokemon: Pikachu")
        console.log("Peso: "+data.weight)
        console.log("Altura: "+data.height)
    })
    .catch(error => console.log(error.message))
