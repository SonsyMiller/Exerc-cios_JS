const cartas = ['🍰','🍰', '🥝','🥝', '🚀','🚀', '🛸','🛸']
const tabuleiro = document.getElementById("tabuleiro")
const contador = document.getElementById("contador")
const reiniciar = document.getElementById("reiniciar")

let embaralhadas = cartas.sort(() => Math.random() - 0.5)
let primeiraCarta = null
let segundaCarta = null
let tentatias = 10
let paresAchados = 0
let bloqueado = false

//Hora de montar o tableiro (Dá só certo dessa vez Mo deus)
embaralhadas.forEach((simbolo) =>{
    const carta = document.createElement("div")
    carta.classList.add("carta")
    carta.innerHTML = `<div class="frente"></div>
        <div class="verso">${simbolo}</div>`
    carta.addEventListener('click', () => virarCarta(carta, simbolo))
    tabuleiro.appendChild(carta)
})

//
function virarCarta(carta, simbolo){
    if (bloqueado || carta.classList.contains("virada")){
        return
    }

    carta.classList.add("virada")
    if(!primeiraCarta){
        primeiraCarta = {carta, simbolo}
    }
    else{
        segundaCarta = {carta, simbolo}
        verificar()
    }
}

//Verifica se é par, mas caso a carta virada seja a segunda a ser
function verificar(){
    bloqueado = true
    if(primeiraCarta.simbolo === segundaCarta.simbolo){
        paresAchados++
        resetar()
        if(paresAchados === cartas.length /2){ //Se os pares acahdos foremmetade de todas as cartas, é porque achou todos os pares
            setTimeout(() => alert('Parabéns, você achou todos os pares, Satisfeito?'), 300)
        }
    }
    else{
        tentatias--
        contador.textContent = tentatias
        setTimeout(() =>{
            primeiraCarta.carta.classList.remove("virada")
            segundaCarta.carta.classList.remove("virada")
            resetar()
        }, 1000)

        if(tentatias <= 0){
            setTimeout(()=> alert("PERDESTE. Arranja algo para fazer irmão"), 500)
            bloquear()
        }
    }
}

function resetar(){
    [primeiraCarta, segundaCarta] = [null, null]
    bloqueado = false
}

function bloquear(){
    const todasCartas = document.querySelectorAll(".carta")
    todasCartas.forEach(carta => carta.removeEventListener('click', virarCarta))
}

//Lembrando a epoca com Unity :-;
reiniciar.addEventListener('click', () => Reiniciar())
function Reiniciar(){
    window.location.reload()
}

