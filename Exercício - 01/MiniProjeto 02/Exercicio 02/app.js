'use strict'

const numeros = function(valor){
    let listaNumeros = []

    if(valor > 10){
        return false
    }

    for(let i = 1; i <= valor; i++){
        listaNumeros.push(i)
    }

    console.log(listaNumeros)
    return listaNumeros
}

const soma = function(valor){

    let listaSoma = []
    let resultado = 0

    if(valor > 10){
        return false
    }


    for(let i = 1; i <= valor; i++){
        resultado +=1
        listaSoma.push(resultado)
    }

    console.log(listaSoma)
    return listaSoma
}

const subtracao = function(valor){
    let listaSubtracao = []
    let resultado = valor

    if(valor > 10){
        return false
    }

    for(let i = 1; i <= valor; i++){
        listaSubtracao.push(valor - i)
    }

    console.log(listaSubtracao)
    return listaSubtracao
}

const multiplicacao = function(valor){
    let listMultiplcacao = []
    let resultado = valor

    if(valor > 10){
        return false
    }

    for(let i = 1; i <= valor; i++){
        listMultiplcacao.push(valor * i)
    }

    console.log(listMultiplcacao)
    return listMultiplcacao
}

const divisao = function(valor){
    let listaDivsao = []
    let resultado = valor

    if(valor > 10){
        return false
    }

    for(let i = 1; i <= valor; i++){
        listaDivsao.push(Number((valor / i).toFixed(2)))
    }

    console.log(listaDivsao)
    return listaDivsao
}

const criarLinha = function(num, soma, sub, multi, divi){

    const tbody = document.getElementById("tabela")

    // limpa a tabela antes
    tbody.innerHTML = ""

    for(let i = 0; i < num.length; i++){

        let tr = document.createElement("tr")

        let tdNum = document.createElement("td")
        tdNum.textContent = num[i]

        let tdSoma = document.createElement("td")
        tdSoma.textContent = soma[i]

        let tdSub = document.createElement("td")
        tdSub.textContent = sub[i]

        let tdMulti = document.createElement("td")
        tdMulti.textContent = multi[i]

        let tdDiv = document.createElement("td")
        tdDiv.textContent = divi[i]

        tr.append(tdNum, tdSoma, tdSub, tdMulti, tdDiv)

        tbody.appendChild(tr)
    }
}

const handleClick = function(){

    const valor = Number(document.getElementById("numeros").value)

    if(!valor || valor <= 0){
        alert ("Digite um valor válido")
        return
    }

    const criarListaDeNumeros(valor)

}
