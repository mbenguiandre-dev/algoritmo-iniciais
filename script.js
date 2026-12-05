function obterIniciais(nomeCompleto) {
    const nomes = nomeCompleto.split(" ");

    const primeiraInicial = nomes[0].charAt(0);
    const segundaInicial = nomes[1].charAt(0);

    return primeiraInicial + "." + segundaInicial;
}

const nome = prompt("Digite o seu nome completo:");

const resultado = obterIniciais(nome);

document.write("As suas iniciais são: " + resultado);