let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1

//let titulo = document.querySelector("h1");
//titulo.innerHTML = "JOGO DO NÚMERO SECRETO!";

//let paragrafo = document.querySelector ("p");
//paragrafo.innerHTML = "Escolha um número entre 1 e 10";

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak (texto, "Brazilian Portuguese Female", {rate:1.2});
}

function exibirMensagemInicial () {
    exibirTextoNaTela ("h1", "Jogo do Número Secreto");
    exibirTextoNaTela ("p", "Escolha um número entre 1 e 10");
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector("input").value;
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela ("h1", "Acertou!");
        let palavraTentativa = tentativas > 1 ? "Tentativas" : "Tentativa";
        let mensagemTentativas = `Você descobriu o Número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela ("p", mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute("disabled");
        
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela ("p", "O Número secreto é menor!");
        } else {
            exibirTextoNaTela ("p", "O Número secreto é maior!");
        } 
        //tentativas = tentativas +1;
        tentativas++;
        limparCampo();
    }
    
    //console.log(chute == numeroSecreto);
}

function gerarNumeroAleatorio() {
    //return parseInt(Math.random() * 10 + 1);
     //let numeroEscolhido = parseInt(Math.random() * 10 + 1);
     let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
     let quantideDeElementosNaLista = listaDeNumerosSorteados.length;

     if (quantideDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
     }


     if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio ();
     } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
     }
}

function limparCampo() {
    chute = document.querySelector("input");
    chute.value = "";   
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    //exibirTextoNaTela ("h1", "Jogo do Número Secreto");
    //exibirTextoNaTela ("p", "Escolha um número entre 1 e 10");
    exibirMensagemInicial ();
    document.getElementById("reiniciar").setAttribute("disabled", true)
};