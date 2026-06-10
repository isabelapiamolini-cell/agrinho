// Estado inicial do jogo
let producao = 1000;
let ambiente = 100;
let tecnologia = 0;
let ano = 0;
let decisaoTomada = false;

// Banco de eventos aleatórios (Agro Forte + Clima)
const eventos = [
    { texto: "Uma praga atingiu a região! O que você fará neste ano?", efeitoProd: -200, efeitoAmb: 0 },
    { texto: "Ano de chuvas perfeitas! A colheita promete ser recorde.", efeitoProd: 300, efeitoAmb: 5 },
    { texto: "Seca prolongada (El Niño). A escassez de água acendeu o alerta.", efeitoProd: -300, efeitoAmb: -10 },
    { texto: "O mercado internacional está valorizando produtos com selo verde!", efeitoProd: 100, efeitoAmb: 0 }
];

let eventoAtual = null;

// Função para avançar o ano e gerar novos desafios
function avancarAno() {
    if (ano > 0 && !decisaoTomada) {
        alert("Por favor, tome uma decisão para o ano atual antes de avançar!");
        return;
    }

    ano++;
    decisaoTomada = false;
    document.getElementById("btn-avancar").disabled = true;

    if (ano > 10) {
        finalizarJogo();
        return;
    }

    // Seleciona um evento aleatório
    eventoAtual = eventos[Math.floor(Math.random() * eventos.length)];
    
    // Aplica os efeitos básicos do evento
    producao += eventoAtual.efeitoProd;
    ambiente += eventoAtual.efeitoAmb;

    // Atualiza a tela
    atualizarPainel();
    document.getElementById("txt-evento").innerText = `[ANO ${ano}] ${eventoAtual.texto}`;
    verificarFimDeJogo();
}

// Função onde o jogador escolhe a estratégia do ano
function tomarDecisao(tipo) {
    if (decisaoTomada) {
        alert("Você já tomou sua decisão este ano. Avance o ano!");
        return;
    }

    if (tipo === 'agro') {
        producao += 400;
        ambiente -= 20;
        document.getElementById("txt-evento").innerText = "Você focou em produção máxima! O lucro subiu, mas o solo e a biodiversidade sofreram desgaste.";
    } else if (tipo === 'sustentavel') {
        if (producao >= 300) {
            producao -= 300; // Custo do investimento
            tecnologia += 25;
            ambiente += 10;
            document.getElementById("txt-evento").innerText = "Investimento feito! Painéis solares e drones de precisão reduzem o desperdício.";
        } else {
            alert("Saldo insuficiente para investir em tecnologia!");
            return;
        }
    } else if (tipo === 'preservar') {
        ambiente += 25;
        producao -= 100; // Deixa de plantar em uma área
        document.getElementById("txt-evento").innerText = "Áreas de Preservação Permanente (APPs) recuperadas! A natureza agradece, mas a área de plantio reduziu um pouco.";
    }

    // Bônus de Tecnologia: Se o agro é tecnológico, ele protege contra perdas ambientais
    if (tecnologia >= 50) {
        ambiente += 5;
        producao += 50;
    }

    decisaoTomada = true;
    document.getElementById("btn-avancar").disabled = false;
    atualizarPainel();
    verificarFimDeJogo();
}

function atualizarPainel() {
    // Garante que o ambiente fique entre 0 e 100
    ambiente = Math.max(0, Math.min(100, ambiente));
    
    document.getElementById("txt-ano").innerText = ano;
    document.getElementById("txt-producao").innerText = `R$ ${producao}`;
    document.getElementById("txt-ambiente").innerText = `${ambiente}%`;
    document.getElementById("txt-tecnologia").innerText = `${tecnologia}%`;
}

function verificarFimDeJogo() {
    if (producao <= 0) {
        alert("Fim de Jogo! Sua fazenda faliu por falta de produção e recursos financeiros.");
        reiniciar();
    } else if (ambiente <= 0) {
        alert("Fim de Jogo! O esgotamento dos recursos naturais causou um colapso ecológico na sua região.");
        reiniciar();
    }
}

function finalizarJogo() {
    if (ambiente >= 70 && producao >= 1500) {
        alert(`🏆 Vitória Perfeita! Você provou que o Agro é forte e o futuro é sustentável! Terminou com R$ ${producao} e ${ambiente}% de preservação!`);
    } else if (ambiente >= 50 && producao >= 1000) {
        alert(`👍 Bom trabalho! Você conseguiu manter o equilíbrio, mas ainda pode melhorar a tecnologia da sua fazenda.`);
    } else {
        alert(`⚠️ O jogo acabou. Você sobreviveu, mas o equilíbrio ficou frágil. Tente investir mais em tecnologia verde da próxima vez!`);
    }
    reiniciar();
}

function reiniciar() {
    producao = 1000;
    ambiente = 100;
    tecnologia = 0;
    ano = 0;
    decisaoTomada = false;
    document.getElementById("btn-avancar").disabled = false;
    atualizarPainel();
    document.getElementById("txt-evento").innerText = "Simulador reiniciado. Clique em 'Avançar Ano' para começar de novo!";
}