var valor1, valor2, valor3, valor4, valor5, valor6

valor1 =10;
valor2 =5;
valor3 =2;
valor4 ="5"
valor5 ="denis"
valor6 ="santos"





//operaadores aritimetricos
document.getElementById("ar1").innerHTML = valor1 + valor2;
document.getElementById("ar2").innerHTML = valor1 - valor2;
document.getElementById("ar3").innerHTML = valor1 * valor2;
document.getElementById("ar4").innerHTML = valor1 / valor2;

//operadores de atribuição
//document.getElementById("at1").innerHTML = ++ valor1 ;
//document.getElementById("at1").innerHTML = -- valor1;
//document.getElementById("at1").innerHTML = = valor1 += valor3;//é a mesma coisa que (valor1 =valor1 +valor3)

//document.getElementById("ar1").innerHTML = valor1 -= valor2;
//document.getElementById("ar1").innerHTML = valor1 *= valor2;
//document.getElementById("ar1").innerHTML = valor1 /= valor2;
//document.getElementById("ar1").innerHTML = valor1 %= valor2;

//operadores de sequencia

document.getElementById("sq1").innerHTML = valor5 + valor6;

//operadores de comparação
document.getElementById("comp1").innerHTML = valor1 > valor2;
document.getElementById("comp2").innerHTML = valor1 < valor2;
document.getElementById("comp3").innerHTML = valor1 >= valor2;
document.getElementById("comp4").innerHTML = valor1 <= valor2;
document.getElementById("comp5").innerHTML = valor2 == valor4;
document.getElementById("comp6").innerHTML = valor1 != valor2;
document.getElementById("comp7").innerHTML = valor2 === valor4;
document.getElementById("comp8").innerHTML = valor2 !== valor2;
document.getElementById("comp9").innerHTML = valor2 && valor3 > valor4;
document.getElementById("comp10").innerHTML = valor2 <= valor1 || valor3;

//operador condicional

document.getElementById("cond1").innerHTML = (valor1 >= valor2)? "sim o valor é maior": "nao o valor nao é maior";

document.getElementById("cond2").innerHTML = (valor2 == valor4 + (valor2 === valor4))? "sim o valor é identico": "nao o valor nao é igual";

document.getElementById("cond1").innerHTML = (valor2 === valor4)? "sim o valor é identico": "nao o valor nao é identico";

//operador logico

document.getElementById("log1").innerHTML = (valor2 <= valor1 || valor3 >= valor4)? "verdadeiro" : "falso";