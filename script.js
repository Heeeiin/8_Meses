window.onload = function() {

    // --- PASSO 1: SEUS DADOS, AGORA COM TÍTULOS ESPECIAIS ---
    const motivos = [
        // Slide 0: Introdução
        { 
            foto: "nois.jpg", 
            frase: "Para Lígia Luz Rodrigues, a  mulher que me dá motivo para ser uma pessoa melhor, minha namorada e futura esposa, fiz esta pequena surpresa em comemoração ao nosso aniversário de OITO meses juntos. Aqui vão alguns dos motivos para te amar:",
            // NOVO: Título especial para o primeiro slide. Altere como quiser.
            titulo: "❤ Surpresinha pra você ❤" 
        },
        
        // Seus 8 motivos (não precisam de um título especial)
        { foto: "ccmq.jpg", frase: "1. Por tu ser essa pessoa incrível. Sou extremamente grato ao universo por ter te colocado na minha vida." },
        { foto: "uni.jpg", frase: "2. Mesmo cansada se esforça pra me fazer feliz, amo e aprecio cada uma das tuas demonstrações de amor." },
        { foto: "sora.jpg", frase: "3. Tua força é admirável e me motiva a também encarar meus desafios. Me inspiro na tua coragem." },
        { foto: "artesa.jpg", frase: "4. A dedicação que coloca naquilo que gosta. Mesmo que as vezes isso te estresse, acho lindo todo esse carinho pelos teus hobbies." },
        { foto: "braba.jpg", frase: "5. As vezes é meio braba" },
        { foto: "trabaio.jpg", frase: "6. É linda fazendo o que ama, sinto até um pouco de inveja de como tu sabe quem é e o que quer." },
        { foto: "ccmq2.jpg", frase: "7. Teu sorriso ser contagiante, tu consegue transmitir tua alegria quando está feliz e isso faz da tua felicidade a minha." },
        { foto: "gatinha.jpg", frase: "8. Tu ser você Lígia, obrigado por ser tão carinhosa, dedicada, esforçada e companheira." },

        // Slide Final: Conclusão
        {
            foto: "wait.jpg", 
            frase: "Muito obrigado por ser você meu bem, TE AMO imensuravelmente e TE ADMIRO mais ainda. Muito obrigado por esses 8 meses juntos e que venham infinitos mais. Espero que tenha gostado, Henrique.",
            // NOVO: Título especial para o último slide. Altere como quiser.
            titulo: "Feliz 8 meses!"
        }
    ];

    // --- PASSO 2: VARIÁVEIS E ELEMENTOS ---
    let motivoAtual = 0;

    // NOVO: Adicionamos a referência para o título principal
    const elementoTitulo = document.getElementById("titulo-principal");
    const elementoCartao = document.getElementById("polaroid-card");
    const elementoFoto = document.getElementById("foto-aleatoria");
    const elementoFrase = document.getElementById("frase-aleatoria");
    const elementoContador = document.getElementById("contador");
    const btnAnterior = document.getElementById("btn-anterior");
    const btnProximo = document.getElementById("btn-proximo");

    // --- PASSO 3: FUNÇÃO PRINCIPAL ATUALIZADA ---
    function mostrarMotivo() {
        const motivo = motivos[motivoAtual];
        const totalMotivosPrincipais = motivos.length - 2;
        // NOVO: Título padrão para os slides do meio
        const tituloPadrao = "8 Motivos pra te amar";

        elementoCartao.classList.add("fade-out");

        setTimeout(() => {
            // --- NOVA LÓGICA PARA O TÍTULO ---
            // Se o motivo atual tiver um 'titulo' especial, use-o.
            // Se não, use o título padrão.
            if (motivo.titulo) {
                elementoTitulo.textContent = motivo.titulo;
            } else {
                elementoTitulo.textContent = tituloPadrao;
            }
            
            // O resto da sua lógica continua igual
            elementoFoto.src = "images/" + motivo.foto;
            elementoFoto.alt = motivo.frase;
            elementoFrase.textContent = motivo.frase;
            
            if (motivoAtual > 0 && motivoAtual < motivos.length - 1) {
                elementoContador.style.display = "block";
                elementoContador.textContent = `${motivoAtual} / ${totalMotivosPrincipais}`;
            } else {
                elementoContador.style.display = "none";
            }
            
            btnAnterior.classList.toggle("hidden", motivoAtual === 0);
            btnProximo.classList.toggle("hidden", motivoAtual === motivos.length - 1);
            
            elementoCartao.classList.remove("fade-out");
        }, 400);
    }

    // --- PASSO 4: EVENTOS DOS BOTÕES (NÃO MUDA) ---
    btnProximo.addEventListener("click", () => {
        if (motivoAtual < motivos.length - 1) {
            motivoAtual++;
            mostrarMotivo();
        }
    });

    btnAnterior.addEventListener("click", () => {
        if (motivoAtual > 0) {
            motivoAtual--;
            mostrarMotivo();
        }
    });

    // --- PASSO 5: EXIBIÇÃO INICIAL ---
    mostrarMotivo();
};