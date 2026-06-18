// =========================================================================
// 1. SISTEMA DE TEMA (DARK/LIGHT MODE COM RECONHECIMENTO DE SISTEMA)
// =========================================================================
const themeToggleBtn = document.getElementById('themeToggle');
const htmlDoc = document.documentElement;

// Aplica a folha de estilo de acordo com a seleção
function applyTheme(theme) {
    htmlDoc.setAttribute('data-theme', theme);
    // Atualiza o ícone do botão
    themeToggleBtn.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    // Salva a configuração no navegador
    localStorage.setItem('agrinhoTheme', theme);
}

// Inicialização: Verifica preferência salva ou do sistema operacional
const savedTheme = localStorage.getItem('agrinhoTheme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    applyTheme(savedTheme);
} else if (systemDark) {
    applyTheme('dark');
}

// Evento ao clicar no botão de tema
themeToggleBtn.addEventListener('click', () => {
    const current = htmlDoc.getAttribute('data-theme');
    applyTheme(current === 'light' ? 'dark' : 'light');
});


// =========================================================================
// 2. SISTEMA DE ABAS (LABORATÓRIO INTERATIVO)
// =========================================================================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove a classe ativa de todos os botões e conteúdos
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Adiciona classe ativa apenas ao botão clicado e à aba correspondente
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});


// =========================================================================
// 3. ANIMAÇÃO PROGRESSIVA DOS CONTADORES (ROLANDO A TELA)
// =========================================================================
const counters = document.querySelectorAll('.counter');
let scrollStarted = false;

function startCounters() {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const speed = 100; // Define o ritmo de crescimento dos números
        const inc = target / speed;

        let current = 0;
        const updateCounter = () => {
            current += inc;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                // Formatação final (adiciona símbolo de percentagem)
                counter.innerText = target + (target === 70 || target === 100 ? '%' : '');
            }
        };
        updateCounter();
    });
}

// Monitora o scroll do usuário para rodar a animação quando ela estiver visível
window.addEventListener('scroll', () => {
    const statsSection = document.querySelector('.stats-bg');
    if (!statsSection) return;
    
    const position = statsSection.getBoundingClientRect().top;
    if (position < window.innerHeight && !scrollStarted) {
        startCounters();
        scrollStarted = true; // Impede que o efeito repita de forma chata
    }
});


// =========================================================================
// 4. LÓGICA DA CALCULADORA DE PEGADA PLÁSTICA
// =========================================================================
const btnCalcular = document.getElementById('btnCalcular');
const inputQtd = document.getElementById('inputQtd');
const painelResultado = document.getElementById('painelResultado');
const msgErro = document.getElementById('msgErro');

btnCalcular.addEventListener('click', () => {
    const qtd = parseInt(inputQtd.value);

    // Validação amigável (sem uso de alerts invasivos)
    if (isNaN(qtd) || qtd <= 0) {
        msgErro.style.display = 'block';
        painelResultado.style.display = 'none';
        inputQtd.style.borderColor = '#ef4444';
        return;
    }

    // Fluxo correto
    msgErro.style.display = 'none';
    inputQtd.style.borderColor = 'var(--border)';
    
    const totalAno = qtd * 52; // 52 semanas no ano
    const anoAtual = new Date().getFullYear();

    // Aplica os valores processados na tela
    document.getElementById('resPetroleo').innerText = totalAno.toLocaleString('pt-BR');
    document.getElementById('resBio').innerText = totalAno.toLocaleString('pt-BR');
    document.getElementById('anoFuturo').innerText = anoAtual + 400; // Tempo médio do plástico

    // Apresenta o bloco final de impacto de forma visível
    painelResultado.style.display = 'grid';
});