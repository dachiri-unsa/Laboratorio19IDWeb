const contenedor = document.querySelector(".contenedor-principal");
const botones = document.querySelector(".contenedor-botones");
const btnSig = document.createElement("button");
btnSig.textContent = "Siguiente";
const btnAnt = document.createElement("button");
btnAnt.textContent = "Anterior";
const listaPokemon = new Array();
const cargarPokemon = async (cantidad) => {
    for (let i = 1 ; i <= cantidad ; i++) {
        const nuevaTarjeta = document.createElement("div");
        nuevaTarjeta.classList.add("tarjeta");
        try {
            const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
            if (!respuesta.ok) {
                throw new Error("Error al obtener API del pokemon Nro "+i)
            }
            const datos = await respuesta.json();
            nuevaTarjeta.innerHTML = `
            <h2>${datos.name.toUpperCase()}</h2>
            <img src="${datos.sprites.front_default}" alt="${DataTransfer.name}">
            <p><strong>ID: ${i} </strong></p>
            `
        }
        catch (error) {
            console.log(error.message);
            nuevaTarjeta.textContent = error.message;
        }
        finally {
            listaPokemon.push(nuevaTarjeta);
        }
    }
    await contenedor.appendChild(listaPokemon[0]);
    await contenedor.appendChild(listaPokemon[1]);
    await contenedor.appendChild(listaPokemon[2]);
    cargarBotones();
}
const cargarBotones = () => {
    if (pagina == 1) {
        botones.innerHTML = "";
        botones.appendChild(btnSig);
    }
    else if (pagina == parseInt((cantidad+2)/3)) {
        botones.innerHTML = ""
        botones.appendChild(btnAnt);
    }
    else {
        botones.innerHTML = ""
        botones.appendChild(btnAnt);
        botones.appendChild(btnSig);
    }
}
let pagina = 1;
let cantidad = 12;
cargarPokemon(cantidad);
btnAnt.addEventListener("click", () => {
    if (pagina != 1) {
        contenedor.innerHTML = "";
        contenedor.appendChild(listaPokemon[3*(pagina-2)]);
        contenedor.appendChild(listaPokemon[3*(pagina-2)+1]);
        contenedor.appendChild(listaPokemon[3*(pagina-2)+2]);
        pagina--;
        cargarBotones();
    }
});
btnSig.addEventListener("click", () => {
    if (pagina != parseInt((cantidad+2)/3)) {
        contenedor.innerHTML = "";
        contenedor.appendChild(listaPokemon[3*(pagina)]);
        contenedor.appendChild(listaPokemon[3*(pagina)+1]);
        contenedor.appendChild(listaPokemon[3*(pagina)+2]);
        pagina++;
        cargarBotones();
    }
});
