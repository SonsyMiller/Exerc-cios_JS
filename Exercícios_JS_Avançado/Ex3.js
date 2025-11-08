
function clonar(obj){
    if(obj === null || typeof obj !== 'object'){
        return obj
    }

    //para arrays
    if(Array.isArray(obj)){
        return obj.map(item => clonar(item))
    }


    //Objetos normais
    const clone = {}
    for(const key in obj){
        if(obj.hasOwnProperty(key)){
            clone[key] = clonar(obj[key])
        }
    }

    return clone
}


const origem = {
    nome: 'Ana',
    idade: '18',
    endereço: {
        cidade: 'Luanda'
    }
}

const copia = clonar(origem)
copia.endereço.cidade = "Benguela"
copia.nome = "Miller"

console.log(origem.nome)
console.log(origem.endereço.cidade)

console.log(copia.nome)
console.log(copia.endereço.cidade)

