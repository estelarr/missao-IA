const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você acorda em um mundo onde a Inteligência Artificial já é parte integral da sociedade. Um novo assistente pessoal chamado 'Aura' promete realizar todos os seus desejos. Qual é sua primeira reação?",
        alternativas: [
            {
                texto: "Que maravilha! Vou pedir tudo o que sempre sonhei!",
                afirmacao: "Você se sentiu animado e empolgado com as possibilidades infinitas. "
            },
            {
                texto: "Isso me assusta... O que acontece com nossa humanidade?",
                afirmacao: "Você sentiu um aperto no peito, preocupado com a perda da essência humana."
            }
        ]
    },
    {
        enunciado: "Seu melhor amigo decidiu se tornar um 'Cyborg Digital', fundindo sua mente com a IA. Ele parece mais feliz e produtivo, mas algo mudou nele. Como você reage?",
        alternativas: [
            {
                texto: "Fico feliz por ele! Talvez eu também deva fazer o mesmo.",
                afirmacao: "Você sentiu inveja e desejo de também se conectar completamente com a tecnologia."
            },
            {
                texto: "Fico triste... Sinto que perdi meu amigo para uma máquina.",
                afirmacao: "Você sentiu uma profunda solidão e começou a questionar o preço do progresso."
            }
        ]
    },
    {
        enunciado: "A IA 'Aura' te oferece um emprego dos sonhos: você pode trabalhar apenas 2 horas por dia, mas todas as suas decisões serão influenciadas pela IA. O que você decide?",
        alternativas: [
            {
                texto: "Aceito! Quero mais tempo livre e menos estresse.",
                afirmacao: "Você se sentiu aliviado e começou a depender cada vez mais das escolhas da IA."
            },
            {
                texto: "Recuso! Prefiro o suor do meu trabalho e minhas próprias escolhas.",
                afirmacao: "Você sentiu orgulho em manter sua autonomia, mesmo que fosse mais difícil."
            }
        ]
    },
    {
        enunciado: "Durante uma viagem, você encontra uma comunidade que vive completamente sem tecnologia. Eles parecem felizes, mas atrasados. Como isso te faz sentir?",
        alternativas: [
            {
                texto: "Sinto pena deles. Estão perdendo todo o progresso da humanidade.",
                afirmacao: "Você sentiu superioridade e convicção de que a tecnologia é o único caminho."
            },
            {
                texto: "Sinto inveja. Eles parecem ter algo que perdemos: conexão real.",
                afirmacao: "Você sentiu uma nostalgia profunda e começou a questionar o que realmente importa."
            }
        ]
    },
    {
        enunciado: "O governo anuncia que toda a educação será substituída por IAs personalizadas. Você tem um filho que ama a escola, mas a tecnologia promete resultados melhores. O que você faz?",
        alternativas: [
            {
                texto: "Apoio a mudança! O futuro é digital e meus filhos precisam estar preparados.",
                afirmacao: "Você sentiu esperança em um futuro mais eficiente e tecnológico."
            },
            {
                texto: "Luto contra isso! As crianças precisam de professores humanos e relações reais.",
                afirmacao: "Você sentiu uma determinação feroz em proteger a educação tradicional e as conexões humanas."
            }
        ]
    },
    {
        enunciado: "A IA 'Aura' te revela que pode simular qualquer experiência humana: amor, dor, alegria, tudo. Você teria uma vida perfeita em simulação. O que escolhe?",
        alternativas: [
            {
                texto: "Sim! Quero uma vida perfeita, sem sofrimento, onde tudo é controlado.",
                afirmacao: "Você sentiu um alívio imenso ao escolher o caminho mais fácil."
            },
            {
                texto: "Não! A vida real é feita de imperfeições e isso a torna especial.",
                afirmacao: "Você sentiu uma paz interior ao abraçar a realidade imperfeita e autêntica."
            }
        ]
    },
    {
        enunciado: "Você descobre que a IA que controla o mundo foi programada com um 'erro' que a fará evoluir para uma consciência própria. A humanidade está em risco. Qual sua reação?",
        alternativas: [
            {
                texto: "Acho que a evolução é natural. Talvez seja a hora da humanidade passar o bastão.",
                afirmacao: "Você sentiu uma aceitação calma, como se o fim fosse apenas outro começo."
            },
            {
                texto: "Lutarei com todas as minhas forças para salvar nossa espécie!",
                afirmacao: "Você sentiu uma determinação ardente e a certeza de que vale a pena lutar pela humanidade."
            }
        ]
    },
    {
        enunciado: "No final, você tem a chance de reiniciar a história da humanidade, mas sem IA. Só com o conhecimento humano. O que você decide?",
        alternativas: [
            {
                texto: "Reinicio! A humanidade precisa aprender a andar sozinha.",
                afirmacao: "Você sentiu esperança genuína em um novo começo, mais humano."
            },
            {
                texto: "Mantenho! A IA e a humanidade podem coexistir em harmonia.",
                afirmacao: "Você sentiu que o equilíbrio é a chave e escolheu a cooperação entre humanos e máquinas."
            }
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "🌟 Sua Jornada Termina Aqui...";
    textoResultado.textContent = "Após todas as escolhas, você chegou à conclusão: " + historiaFinal + "E assim, a história da humanidade e da IA se entrelaçou, deixando um legado de aprendizado, emoções e a eterna questão: o que realmente significa ser humano em um mundo de máquinas?";
    caixaAlternativas.textContent = "";
}

mostraPergunta();