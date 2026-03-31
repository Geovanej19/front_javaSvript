'use strict'

const criarListaDeNumeros = function(valor){
    let listaNumeros = []

    for(let i = 1; i<= valor; i++){
        listaNumeros.push(i)
    }
    console.log(listaNumeros)
    return listaNumeros
}

const criaListaPares = function(valor){
    let listaPares = []

    for(let i = 2; i <= 2 * valor; i++){

        if(i % 2 === 0){
            listaPares.push(i)
        }
    }
        console.log(listaPares)
        return listaPares
    
}

const criarListaImpares = function(valor){
    let listaImpares = []

    for(let i = 1; i <= 2 * valor -1; i = i + 2){
        listaImpares.push(i)
    }

    console.log(listaImpares)
    return listaImpares
}

const criarListaMultiplos = function(valor){
    let listaMultiplos = []

    for(let i = 5; i <= valor; i += 5){
        listaMultiplos.push(i)
    }

    console.log(listaMultiplos)
    return listaMultiplos
}

const criarListaPotencia = function(valor){
    let listaPotencia = []

    for(let i = 0; i <= valor; i++){
        listaPotencia.push(2 ** i)
    }

    console.log(listaPotencia)
    return listaPotencia
}


const criarLinha = function(cont, par, impar, multi, pot){

    const tbody = document.getElementById("tabela")

    tbody.innerHTML = ""

    for(let i = 0; i < cont.length; i++){

        let tr = document.createElement("tr")

        let tdNumero = document.createElement("td")
        tdNumero.textContent = cont[i]

        let tdPar = document.createElement("td")
        tdPar.textContent = par[i]

        let tdImpar = document.createElement("td")
        tdImpar.textContent = impar[i]

        let tdMulti = document.createElement("td")
        tdMulti.textContent = multi[i]

        let tdPot = document.createElement("td")
        tdPot.textContent = pot[i]


        tr.appendChild(tdNumero)
        tr.appendChild(tdPar)
        tr.appendChild(tdImpar)
        tr.appendChild(tdMulti)
        tr.appendChild(tdPot)


        tbody.appendChild(tr)
    }
}

const handleClick = function(){

    const valor = Number(document.getElementById("quantidade").value)

    if(!valor || valor <= 0){
        alert("Digite um número válido")
        return
    }

    const numeros = criarListaDeNumeros(valor)
    const pares = criaListaPares(valor)
    const impares = criarListaImpares(valor)
    const multiplos = criarListaMultiplos(valor * 5)
    const potencias = criarListaPotencia(valor)

    criarLinha(numeros, pares, impares, multiplos, potencias)
}

