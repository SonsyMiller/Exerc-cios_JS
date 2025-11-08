const jogadores = []
const tab = document.getElementById("tabela")

quant = prompt("Quantos jogadores serão registados: ")

for(let i=0; i<quant; i++){
    let nome = prompt("Nome:")
    let pont = prompt("Pontuação:")
    let jogador = {nome,pont}
    jogadores.push(jogador)
}

jogadores.sort((a,b) =>{
    return b.pont - a.pont
})

//j = JSON.stringify(jogadores)

jogadores.forEach(jogador => {
    let lugar = document.createElement("tr")
    let nomeTd = document.createElement("td")
    let pontTd = document.createElement("td")

    nomeTd.textContent = jogador.nome
    pontTd.textContent = jogador.pont

    lugar.appendChild(nomeTd)
    lugar.appendChild(pontTd)

    tab.appendChild(lugar)
});

console.log(jogadores)