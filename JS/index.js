function getComputerChoice() {
    let numeroArredondado = Math.floor(Math.random() * 3);

    if (numeroArredondado === 0) {
        return "pedra";
    } else if (numeroArredondado === 1) {
        return "papel";
    } else {
        return "tesoura";
    }
}

const pedraBtn = document.querySelector("#pedra");
const papelBtn = document.querySelector("#papel");
const tesouraBtn = document.querySelector("#tesoura");

const scoreHumano = document.querySelector("#humanoScore");
const scoreComputer = document.querySelector("#computerScore");
const resultado = document.querySelector("#demo");

let pontosHumanos = 0;
let pontosComputer = 0;

let jogadaHumano = "";

pedraBtn.addEventListener("click", () => {
    jogadaHumano = "pedra";
    const escolhaMaquina = getComputerChoice();

    resultado.classList.remove(
        "resultado-game-empate",
        "resultado-game-vitoria",
        "resultado-game-derrota"
    );

    if (jogadaHumano === escolhaMaquina) {
        console.log("Empate");
        resultado.textContent =
            "Empate! Sua Jogada " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-empate");
    } else if (escolhaMaquina === "tesoura") {
        pontosHumanos++;
        scoreHumano.textContent = pontosHumanos;
        resultado.textContent =
            "Você venceu! Sua Jogada, " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô, " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-vitoria");
    } else {
        pontosComputer++;
        scoreComputer.textContent = pontosComputer;
        resultado.textContent =
            "Você perdeu! Sua Jogada, " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô, " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-derrota");
    }
});

papelBtn.addEventListener("click", () => {
    jogadaHumano = "papel";
    const escolhaMaquina = getComputerChoice();

    resultado.classList.remove(
        "resultado-game-empate",
        "resultado-game-vitoria",
        "resultado-game-derrota"
    );

    if (jogadaHumano === escolhaMaquina) {
        console.log("Empate");
        resultado.textContent =
            "Empate! Sua Jogada " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-empate");
    } else if (escolhaMaquina === "pedra") {
        pontosHumanos++;
        scoreHumano.textContent = pontosHumanos;
        resultado.textContent =
            "Você venceu! Sua Jogada, " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô, " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-vitoria");
    } else {
        pontosComputer++;
        scoreComputer.textContent = pontosComputer;
        resultado.textContent =
            "Você perdeu! Sua Jogada, " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô, " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-derrota");
    }
});

tesouraBtn.addEventListener("click", () => {
    jogadaHumano = "tesoura";
    const escolhaMaquina = getComputerChoice();

    resultado.classList.remove(
        "resultado-game-empate",
        "resultado-game-vitoria",
        "resultado-game-derrota"
    );

    if (jogadaHumano === escolhaMaquina) {
        console.log("Empate");
        resultado.textContent =
            "Empate! Sua Jogada " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-empate");
    } else if (escolhaMaquina === "papel") {
        pontosHumanos++;
        scoreHumano.textContent = pontosHumanos;
        resultado.textContent =
            "Você venceu! Sua Jogada, " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô, " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-vitoria");
    } else {
        pontosComputer++;
        scoreComputer.textContent = pontosComputer;
        resultado.textContent =
            "Você perdeu! Sua Jogada, " +
            jogadaHumano.toUpperCase() +
            " Jogada Robô, " +
            escolhaMaquina.toUpperCase();
        resultado.classList.add("resultado-game-derrota");
    }
});
