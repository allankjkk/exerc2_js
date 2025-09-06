let aulas = Number(prompt("Numero de Aulas: "));
let faltas = Number(prompt("Numero de Faltas: "));

let percentagem = (faltas / aulas) * 100;

let situacaoFinal = "";

var p1, p2, nota_rec, media, mediafinal;

if (percentagem > 25){
    situacaoFinal = "Aluno reprovado por falta";
} else {
    console.log("Aluno com frequencia aprovada");
    
    p1 = Number(prompt("Nota 1: "));
    p2 = Number(prompt("Nota 2: "));

    media = (p1 + p2) / 2;

    if (media >= 7){
        situacaoFinal = "Aluno aprovado por média";
    } else if (media >= 5){
        console.log("Aluno em recuperação");
        nota_rec = Number(prompt("Insira nota da Recuperação: "));
        mediafinal = (media + nota_rec) / 2;

        if (mediafinal >= 5){
            situacaoFinal = "Aluno aprovado após recuperação";
        } else {
            situacaoFinal = "Aluno reprovado após recuperação";
        }
    } else {
        situacaoFinal = "Aluno reprovado por nota";
    }
}

console.log("----- RESUMO DO ALUNO -----");
console.log("Número de Aulas:", aulas);
console.log("Número de Faltas:", faltas);
console.log("Percentual de presença:", percentagem.toFixed(2) + "%");
console.log("Nota 1:", p1);
console.log("Nota 2:", p2);
if (typeof nota_rec !== "undefined") {
    console.log("Nota recuperação:", nota_rec);
}
if (typeof mediafinal !== "undefined") {
    console.log("Média final após recuperação:", mediafinal.toFixed(2));
}
console.log("Situação final do aluno:", situacaoFinal);
console.log("----------------------------");
