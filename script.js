// ==============================================
// PORTAL DE COMPRAS - UNIMED
// script.js
// ==============================================


//==============================
// DADOS DO DASHBOARD
//==============================

let solicitacoesAbertas = 32;
let solicitacoesAndamento = 18;
let solicitacoesFechadas = 146;
let ordensCompra = 141;
let ordensParciais = 12;

let numeroOC = 1003;


//==============================
// ATUALIZA DASHBOARD
//==============================

function atualizarDashboard(){

    document.getElementById("abertas").innerHTML =
        solicitacoesAbertas;

    document.getElementById("andamento").innerHTML =
        solicitacoesAndamento;

    document.getElementById("fechadas").innerHTML =
        solicitacoesFechadas;

    document.getElementById("oc").innerHTML =
        ordensCompra;

    document.getElementById("parcial").innerHTML =
        ordensParciais;

}



//==============================
// FECHAR SOLICITAÇÃO
//==============================

function fecharSolicitacao(botao){

    if(!confirm("Deseja fechar esta solicitação e gerar uma Ordem de Compra?"))
        return;


    let linha = botao.parentNode.parentNode;

    linha.cells[4].innerHTML =
        "<span class='fechada'>Fechada</span>";

    botao.innerHTML="Finalizada";
    botao.disabled=true;


    solicitacoesAbertas--;
    solicitacoesFechadas++;
    ordensCompra++;

    atualizarDashboard();

    gerarOC();

    alert("Solicitação fechada com sucesso!\n\nOrdem de Compra criada.");

}



//==============================
// GERA NOVA ORDEM
//==============================

function gerarOC(){

    numeroOC++;

    let tabela =
        document.getElementById("tabelaOC");

    let novaLinha =
        tabela.insertRow();

    novaLinha.innerHTML =

`
<td>OC-2026-${numeroOC}</td>

<td>Fornecedor Selecionado</td>

<td>R$ ${(Math.random()*40000+5000).toFixed(2)}</td>

<td>

<span class="parcial">

Aguardando Entrega

</span>

</td>

`;

}



//==============================
// GRAFICO COMPRAS
//==============================

new Chart(

document.getElementById("graficoCompras"),

{

type:"bar",

data:{

labels:[

"Jan",
"Fev",
"Mar",
"Abr",
"Mai",
"Jun",
"Jul",
"Ago",
"Set",
"Out",
"Nov",
"Dez"

],

datasets:[{

label:"Compras",

data:[

280,
350,
410,
520,
630,
700,
610,
720,
830,
910,
850,
980

],

backgroundColor:"#00995D"

}]

},

options:{

responsive:true,

plugins:{

legend:{

display:false

}

}

}

}

);




//==============================
// GRAFICO SAVING
//==============================

new Chart(

document.getElementById("graficoSaving"),

{

type:"line",

data:{

labels:[

"Jan",
"Fev",
"Mar",
"Abr",
"Mai",
"Jun",
"Jul",
"Ago",
"Set",
"Out",
"Nov",
"Dez"

],

datasets:[{

label:"Saving",

data:[

18,
22,
24,
26,
31,
34,
36,
38,
43,
46,
49,
55

],

borderColor:"#0E9F45",

backgroundColor:"#7FDDB7",

fill:true,

tension:.4

}]

},

options:{

responsive:true

}

}

);




//==============================
// ANIMAÇÃO DOS CARDS
//==============================

const cards =
document.querySelectorAll(".card");


cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-8px)";

});


card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});




//==============================
// MENU
//==============================

const menu =
document.querySelectorAll(".sidebar li");


menu.forEach(item=>{

item.addEventListener("click",function(){

menu.forEach(i=>i.classList.remove("ativo"));

this.classList.add("ativo");

});

});




//==============================
// INICIALIZA
//==============================

atualizarDashboard();

console.log("Portal de Compras iniciado com sucesso.");