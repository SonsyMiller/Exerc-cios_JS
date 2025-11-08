async function executar(funcoes) {
    let resultado = []

    for(const funcao of funcoes){
        resultado.push(await funcao())
    }
    return resultado
}

const funcoes = [
    () => new Promise(r => setTimeout(() => r('Primeira'), 1000)),
    () => new Promise(r => setTimeout(() => r('Segunda'), 500))
]

executar(funcoes)
    .then(saida => console.log(saida))
    .catch(erro => console.error(erro));
