let unidadeUsada = "px"

function visualizar() {
    const copiar = document.querySelector(".copiar")
    const ValorAltura = document.getElementById("altura").value
    const ValorLargura = document.getElementById("largura").value
    const ValorBorda = document.getElementById("borda").value
    const cor = document.getElementById("cor").value
    const resultado = document.querySelector(".resultado")
    const corBackground = document.getElementById("corbackground").value

    const BSE = document.getElementById("BSE").value
    const BIE = document.getElementById("BIE").value
    const BSD = document.getElementById("BSD").value
    const BID = document.getElementById("BID").value


    resultado.style.height = `${ValorAltura}${unidadeUsada}`
    resultado.style.width = `${ValorLargura}${unidadeUsada}`
    resultado.style.border = `${ValorBorda}${unidadeUsada} solid ${cor}`
    resultado.style.borderRadius = `${BSE}${unidadeUsada} ${BSD}${unidadeUsada} ${BID}${unidadeUsada} ${BIE}${unidadeUsada}`
    resultado.style.backgroundColor = `${corBackground}`


    copiar.innerHTML = `{
    height: ${ValorAltura};
    width: ${ValorLargura};
    border: ${ValorBorda} solid ${cor};
    border-radius: ${BSE}${unidadeUsada} ${BSD}${unidadeUsada} ${BID}${unidadeUsada} ${BIE}${unidadeUsada};
    background-color: ${corBackground};
    }`

}

function gerar() {
    const copiar = document.querySelector(".copiar")
    const cor = document.getElementById("cor").value
    const resultado = document.querySelector(".resultado")
    const corBackground = document.getElementById("corbackground").value

    function gerarNumero(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min
    }

    const altura = resultado.style.height = `${gerarNumero(0, 600)}${unidadeUsada}`
    const largura = resultado.style.width = `${gerarNumero(0, 800)}${unidadeUsada}`
    const borda = resultado.style.border = `${gerarNumero(0, 50)}${unidadeUsada} solid ${cor}`
    const arrendodamneto = resultado.style.borderRadius = `${gerarNumero(0, 100)}${unidadeUsada} ${gerarNumero(0, 100)}${unidadeUsada} ${gerarNumero(0, 100)}${unidadeUsada} ${gerarNumero(0, 100)}${unidadeUsada}`
    const Background = resultado.style.backgroundColor = `${corBackground}`

    copiar.innerHTML = `{
    height: ${altura};
    width: ${largura};
    border: ${borda};
    border-radius: ${arrendodamneto};
    background-color: ${Background};
    }`

}

unidades.addEventListener("change", () => {
    const unidades = document.getElementById("unidades").value

    unidadeUsada = unidades
})