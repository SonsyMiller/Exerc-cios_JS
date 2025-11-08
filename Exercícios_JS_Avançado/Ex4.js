function transformar(obj, chaveParente = '', resultado = {}) {
  for (const [chave, valor] of Object.entries(obj)) {
    const novaChave = chaveParente ? `${chaveParente}.${chave}` : chave;

    if (typeof valor === 'object' && valor !== null && !Array.isArray(valor)) {
      transformar(valor, novaChave, resultado);
    } else {
      resultado[novaChave] = valor;
    }
  }
  return resultado;
}

const entrada = {
  user: {
    nome: "Miller",
    idade: 18
  }
};

const saida = transformar(entrada);
console.log(saida);
