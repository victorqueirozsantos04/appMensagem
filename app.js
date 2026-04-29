let frases = ["seja livre e leve!", "viva como se não ouvesse fim", "seja melhor!"];



let frasesCopiada = [...frases];

function geradorMensagem() {


if (frases.length == 0) {
frases = [...frasesCopiada]
}
let indiceGerado = Math.floor(Math.random() * (frases.length));
let fraseGerada = frases[indiceGerado]
document.querySelector("#saida").textContent = fraseGerada;
frases.splice(indiceGerado, 1)

console.log(fraseGerada)
}