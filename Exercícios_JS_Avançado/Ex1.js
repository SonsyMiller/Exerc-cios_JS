let array = []
let contado = []
const objAux = []

count = prompt("Digite a quantidade de números: ")

for(let i = 0; i < count; i++){
    num = prompt("Insira o número:")
    array.push(num)
}

for(let i = 0; i<array.length; i++){
    let ver = array[i]
    const quant = array.filter(numb => numb === ver).length
    
    if(!contado.includes(ver,0)){
        let obj = { "numero": ver, "vezes": quant}
        objAux.push(obj)

        contado.push(ver) //recebe quem já foi contado
    }
}

objAux.sort(function(a,b){
    return b.vezes - a.vezes
})

const resultado = objAux.slice(0,3)

alert(JSON.stringify(resultado))