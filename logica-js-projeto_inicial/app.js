console.log ("Hello World!");
alert ("Bem vindo ao jogo do número secreto");
let numeroMaximo = 50;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto);
let chute;
let tentativas = 1;

//enquanto chute não for igual ao n.s.
while (chute != numeroSecreto) {
    chute = prompt (`Escolha um número entre 1 e ${numeroMaximo}`);
        // Se chute for igual ao número secreto
    if (chute == numeroSecreto) {
        break;
    } else {
        if (chute > numeroSecreto) {
            alert (`O número secreto é menor que ${chute}`);
        } else {
            alert (`O número secreto é maior que ${chute}`);
        }
        // +1 Tentativa
        tentativas++;
    }
}      

let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
alert (`Parabéns! Você acertou o número secreto "${numeroSecreto}". Em ${tentativas} ${palavraTentativa}!`);