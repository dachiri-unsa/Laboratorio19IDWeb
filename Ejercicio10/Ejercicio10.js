const contenedor = document.querySelector(".contenedor_tarjetas");
const cargar10Tarjetas = async (cantidad) => {
    try {
        for (let i = 1 ; i <= cantidad ; i++) {
            const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}/`);
            if (!respuesta.ok) {
                throw new Error(`Ocurrio un error al obtener el API del pokemon Nro${i}.`);
            }
            const datos = await respuesta.json();
            const nuevaTarjeta = document.createElement("div");
            nuevaTarjeta.classList.add("tarjeta");
            nuevaTarjeta.innerHTML = `
            <p><strong>Nombre: <strong> ${datos.name.toUpperCase()} </p>
            <img src= "${datos.sprites.front_default}" alt="${datos.name}">
            <p><strong>ID: <strong> ${i} </p>
            `
            contenedor.appendChild(nuevaTarjeta);
        }
    }
    catch (error) {
        console.log(error.message);
        contenedor.textContent = "Ocurrio un error."
    }
}
cargar10Tarjetas(10);
