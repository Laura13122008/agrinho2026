const stages = [
    { lvl: 1, name: "Básico", title: "Manejo Inicial", desc: "Sua terra precisa de preparo.", a: "Aragem Profunda (+Prod, -Env)", b: "Plantio Direto (+Env, -Prod)" },
    { lvl: 1, name: "Básico", title: "Defensivos", desc: "Pragas detectadas!", a: "Químico Forte (+Prod, -Env)", b: "Biológico (+Env, -Prod)" },
    { lvl: 2, name: "Intermediário", title: "Adubação", desc: "O solo está pobre em nutrientes.", a: "NPK Sintético (++Prod, --Env)", b: "Compostagem Orgânica (+Env, -Prod)" },
    { lvl: 2, name: "Avançado", title: "SECA EXTREMA", desc: "O nível dos rios caiu 40%.", a: "Bombear mais água (-Env, -Prod)", b: "Sacrificar Colheita (+Env, --Prod)" },
    { lvl: 3, name: "Elite", title: "Energia na Fazenda", desc: "Como alimentar suas máquinas?", a: "Diesel Comum (Barato/Poluente)", b: "Biodiesel/Solar (Caro/Limpo)" },
    { lvl: 3, name: "Elite", title: "TECNOLOGIA 4.0", desc: "Investir em drones e IA?", a: "Manter Tradicional (Estável)", b: "Investir em IA (--Prod agora, ++Tudo depois)" }
];

function movePlayer() {
    const p = document.getElementById('player');
    // Mantém o scaleX(-1) para o trator pular sem virar de costas
    p.style.transform = "scaleX(-1) translateY(-20px) scale(1.1)";
    setTimeout(() => {
        p.style.transform = "scaleX(-1) translateY(0) scale(1)";
    }, 300);
}

function processChoice(choice) {
    const ev = stages[currentIdx];
    const log = document.getElementById('event-log');
    
    // Aciona a animação de avanço para a frente
    movePlayer();

    if (choice === 'a') {
        stats.prod = Math.min(100, stats.prod + 15);
        stats.env = Math.max(0, stats.env - (ev.lvl * 7));
        log.innerText = "Última escolha: Foco em Produção.";
    } else {
        stats.prod = Math.max(0, stats.prod - (ev.lvl * 5));
        stats.env = Math.min(100, stats.env + 15);
        log.innerText = "Última escolha: Foco Ambiental.";
    }

    document.getElementById('decision-overlay').classList.add('hidden');
    updateUI();

    if (stats.prod <= 0 || stats.env <= 0) {
        gameOver(stats.prod <= 0 ? "Sua fazenda faliu!" : "O ecossistema colapsou!");
        return;
    }

    currentIdx++;
    if (currentIdx < stages.length) {
        setTimeout(showEvent, 1500);
    } else {
        gameOver("Parabéns! Você alcançou a Maestria Sustentável!");
    }
}