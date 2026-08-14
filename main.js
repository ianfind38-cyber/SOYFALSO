let posibilidades = ["Piedra", "Papel", "Tijera"];

function maquina() {
    let eleccion = Math.floor(Math.random() * 3);
    return posibilidades[eleccion];
}

function jugar(eleccionUsuario, eleccionMaquina) {
    if (eleccionUsuario === eleccionMaquina) {
        return "Empate";
    } else if (
        (eleccionUsuario === "Piedra" && eleccionMaquina === "Tijera") ||
        (eleccionUsuario === "Papel" && eleccionMaquina === "Piedra") ||
        (eleccionUsuario === "Tijera" && eleccionMaquina === "Papel")
    ) {
        return "Gana el usuario";
    } else {
        return "Gana la máquina";
    }
}

function Usuario(eleccionUsuario) {
    let eleccionMaquina = maquina();
    let resultado = jugar(eleccionUsuario, eleccionMaquina);

    document.getElementById("resultado").textContent =
        "Vos: " + eleccionUsuario + " — Máquina: " + eleccionMaquina + " — " + resultado;
}

document.getElementById("piedra").addEventListener("click", function () {
    Usuario("Piedra");
});

document.getElementById("papel").addEventListener("click", function () {
    Usuario("Papel");
});

document.getElementById("tijera").addEventListener("click", function () {
    Usuario("Tijera");
});