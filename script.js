let nome = prompt("Bem-vindo(a) a Média Digital, informe seu nome para começarmos.");
let nota1 = Number(prompt(`Olá, ${nome}, nos diga sua nota na materia de Portugues.`));
let nota2 = Number(prompt(`${nome}, sua nota foi adquirida, agora informe a nota de Matematica.`));
let nota3 = Number(prompt(`${nome}, a nota de matematica foi incluida no sitema, para encerarmos, informe a nota em ciencias.`));

let calculo = nota1 + nota2 + nota3 ; 
let media = calculo / 3 ;

alert("Calculando a média... (Precione ok).")

if(media >= 10){
    alert(`Parabens, ${nome}, você tirou ${media}, 100% aprovado! Você vai ser o futuro do Brasil.`)
}
else if(media >= 9){
    alert(`Parabens, ${nome}, você tirou ${media}, por pouco não tira um 10. Aprovado.`)
}
else if(media >= 8){
    alert(`Parabens, ${nome}, você tirou ${media}, uma média de 8 está otimo. Aprovado`)
}
else if(media >= 7){
    alert(`Parabens, ${nome}, você tirou ${media}, esta bem na media Aprovado`)
}
else if(media >= 6){
    alert(`${nome}, você tirou ${media}, aprovado`)
}
else if(media >= 5){
    alert(`você tirou ${media}, aprovado`)
}
else if(media <= 1){
    alert(`Você é burro. (você tirou ${media})`)
}
else if(media <= 2){
    alert(`Vegonha da professon! (você tirou ${media})`)
}
else if(media <= 3){
    alert(`Um ${media}?? da para melhorar isso`)
}
else if(media <= 4){
    alert(`você tirou ${media}, reprovado, quase passa.`)
}