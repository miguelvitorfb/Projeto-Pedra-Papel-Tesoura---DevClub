const result = document.querySelector(".result");
const userPontuation = document.querySelector("#userPontuation");
const machinePontuation = document.querySelector("#machinePontuation");
const botaos = document.querySelectorAll("button")

let userPontuationMais = 0
let machinePontuationMais = 0

const boom = () =>{
     userPontuationMais = 1000
     userPontuation.innerHTML = userPontuationMais
     result.innerHTML = `BOOOOOOOOOOOM! Você venceu, com 1000 pontos a Alexa já era`
    
     for(let i = 0;i<botaos.length;i++){
        botaos[i].disabled = true
     }

}

const userChoice = choice => {

    playTheGame(choice, machineChoice())

}

const machineChoice = () => {
    const choices = ["rock", "paper", "scissors"]
    const random = Number(Math.floor(Math.random() * 3))
    return choices[random]
}

const playTheGame = (user, machine) => {
    if (user === machine) {
        result.innerHTML = `Empate!`
    }
    else if ((user === "rock" && machine === "scissors") || (user === "scissors" && machine === "paper") || (user === "paper" && machine === "rock")) {
        userPontuationMais++
        result.innerHTML = "Você ganhou!!"
        userPontuation.innerHTML = userPontuationMais
    }
    else {
        machinePontuationMais++
        result.innerHTML = "Alexa WINS!"
        machinePontuation.innerHTML = machinePontuationMais
    }
}

const resetar = () => {
 userPontuationMais = 0
     machinePontuationMais = 0
    userPontuation.innerHTML = userPontuationMais
    machinePontuation.innerHTML = machinePontuationMais
    result.innerHTML = ``

     for(let i = 0;i<botaos.length;i++){
        botaos[i].disabled = false
     }
}




//pedra -> tesoura -> papel