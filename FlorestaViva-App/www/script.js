document.addEventListener("DOMContentLoaded", () => {
    const activePage = decodeURIComponent(window.location.pathname.split("/").pop() || "index.html");
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const href = decodeURIComponent((link.getAttribute('href') || '').split('#')[0]);
        if (href === activePage || (activePage === '' && href === 'index.html')) {
            link.classList.add('ativo');
            link.setAttribute('aria-current', 'page');
        }
    });

    // Menu compacto para celular: os links ficam dentro de um painel recolhível.
    document.querySelectorAll('.navbar').forEach(navbar => {
        const links = navbar.querySelector('.nav-links');
        const logo = navbar.querySelector('.logo');
        if (!links || navbar.querySelector('.mobile-menu-toggle')) return;

        const menuButton = document.createElement('button');
        menuButton.type = 'button';
        menuButton.className = 'mobile-menu-toggle';
        menuButton.setAttribute('aria-label', 'Abrir menu de navegação');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        if (logo && logo.parentElement) {
            logo.insertAdjacentElement('afterend', menuButton);
        } else {
            navbar.insertBefore(menuButton, links);
        }

        const fecharMenu = () => {
            navbar.classList.remove('menu-aberto');
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Abrir menu de navegação');
            menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        };

        menuButton.addEventListener('click', () => {
            const aberto = navbar.classList.toggle('menu-aberto');
            menuButton.setAttribute('aria-expanded', String(aberto));
            menuButton.setAttribute('aria-label', aberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
            menuButton.innerHTML = aberto
                ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
                : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        });

        links.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') fecharMenu();
        });
    });

    const elementsToReveal = document.querySelectorAll('.secao-revelar');
    if ('IntersectionObserver' in window) {
        const intersectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('ativa');
                    intersectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        elementsToReveal.forEach(el => intersectionObserver.observe(el));
    } else {
        elementsToReveal.forEach(el => el.classList.add('ativa'));
    }
});


// ==========================================================
// PRODUTOS
// ==========================================================

const dadosProdutos = {
    'cupuacu': {
        titulo: 'Brownie de Paçoca',
        origem: '<i class="fa-solid fa-location-dot"></i> Cooperativas de Ratanabá',
        descricao: 'Uma verdadeira celebração brasileira. A paçoca traz seu sabor marcante de amendoim torrado, levemente salgado e irresistivelmente cremoso, que se funde perfeitamente à massa densa e intensa do nosso brownie de cacau. Cada mordida é um equilíbrio perfeito entre o doce e o tostado, criando uma explosão de sabor e textura que desperta memórias afetivas e garante uma experiência única e indulgente.',
        preco: 'R$ 8,00',
        classeImg: 'img-cupuacu'
    },

    'castanha': {
        titulo: 'Brownie de Castanha-do-Pará',
        origem: '<i class="fa-solid fa-location-dot"></i> Reservas Extrativistas da Bacia Amazônica',
        descricao: 'Feito para os amantes de crocância. As castanhas são selecionadas a dedo e ricas em selênio e gorduras boas. Elas são incorporadas à nossa receita resultando em um sabor rústico e intenso. O monitoramento de umidade garante que os ingredientes cheguem perfeitos até a produção.',
        preco: 'R$ 9,00',
        classeImg: 'img-castanha'
    }
};


function abrirModal(idProduto) {
    const modal = document.getElementById('modalProduto');
    const produto = dadosProdutos[idProduto];

    if (modal && produto) {
        document.getElementById('modalTitulo').innerText = produto.titulo;
        document.getElementById('modalOrigem').innerHTML = produto.origem;
        document.getElementById('modalDescricao').innerText = produto.descricao;
        document.getElementById('modalPreco').innerText = produto.preco;
        document.getElementById('modalImg').className =
            'modal-imagem ' + produto.classeImg;

        modal.classList.add('ativo');
    }
}


function fecharModal() {
    const modal = document.getElementById('modalProduto');

    if (modal) {
        modal.classList.remove('ativo');
    }
}


function abrirModalMapa() {
    const modal = document.getElementById('modalMapa');

    if (modal) {
        modal.classList.add('ativo');
    }
}


function fecharModalMapa() {
    const modal = document.getElementById('modalMapa');

    if (modal) {
        modal.classList.remove('ativo');
    }
}


// ==========================================================
// GRÁFICOS DOS SENSORES
// ==========================================================

let graficoInstancia = null;

const pluginEfeitoNeon = {
    id: 'efeitoNeon',

    beforeDatasetsDraw: (chart) => {
        const ctx = chart.ctx;

        ctx.save();
        ctx.shadowColor =
            chart.data.datasets[0].borderColor;

        ctx.shadowBlur = 20;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 4;
    },

    afterDatasetsDraw: (chart) => {
        chart.ctx.restore();
    }
};


function abrirModalSensor(
    idSensor,
    titulo,
    unidade,
    corHex
) {

    const modal =
        document.getElementById('modalSensor');

    if (!modal) {
        return;
    }


    const elementoSensor =
        document.getElementById(idSensor);

    if (!elementoSensor) {
        console.warn(
            'Sensor não encontrado:',
            idSensor
        );
        return;
    }


    document.getElementById(
        'modalSensorTitulo'
    ).innerText = titulo;


    document.getElementById(
        'modalSensorValor'
    ).innerHTML =
        elementoSensor.innerHTML;


    const horas = [
        '00:00',
        '04:00',
        '08:00',
        '12:00',
        '16:00',
        '20:00',
        'Agora'
    ];


    let historico = [
        0,
        0,
        0,
        0,
        0,
        0,
        0
    ];


    const canvas =
        document.getElementById(
            'graficoCanvas'
        );


    if (!canvas) {
        return;
    }


    const ctx =
        canvas.getContext('2d');


    if (graficoInstancia) {
        graficoInstancia.destroy();
    }


    let grad =
        ctx.createLinearGradient(
            0,
            0,
            0,
            canvas.parentElement.clientHeight
        );


    grad.addColorStop(
        0,
        corHex + '80'
    );

    grad.addColorStop(
        0.5,
        corHex + '05'
    );

    grad.addColorStop(
        1,
        corHex + '80'
    );


    graficoInstancia =
        new Chart(
            ctx,
            {
                type: 'line',

                data: {
                    labels: horas,

                    datasets: [{
                        label: 'Variação',

                        data: historico,

                        borderColor: corHex,

                        backgroundColor: grad,

                        borderWidth: 4,

                        fill: {
                            target: 'origin'
                        },

                        tension: 0.4,

                        cubicInterpolationMode:
                            'monotone',

                        pointBackgroundColor:
                            '#0F172A',

                        pointBorderColor:
                            corHex,

                        pointBorderWidth: 3,

                        pointRadius: 0,

                        pointHoverRadius: 8,

                        pointHoverBackgroundColor:
                            '#fff'
                    }]
                },

                plugins: [
                    pluginEfeitoNeon
                ],

                options: {
                    responsive: true,

                    maintainAspectRatio:
                        false,

                    layout: {
                        padding: {
                            top: 20,
                            bottom: 10,
                            left: 10,
                            right: 20
                        }
                    },

                    animation: {
                        y: {
                            duration: 2500,
                            easing: 'easeOutElastic'
                        },

                        x: {
                            duration: 1500,
                            easing: 'easeOutQuart'
                        }
                    },

                    plugins: {

                        legend: {
                            display: false
                        },

                        tooltip: {

                            backgroundColor:
                                'rgba(5, 10, 8, 0.95)',

                            titleColor:
                                '#94A3B8',

                            titleFont: {
                                size: 13,
                                family: 'Outfit',
                                weight: '600'
                            },

                            bodyColor:
                                '#fff',

                            bodyFont: {
                                size: 20,
                                weight: '800',
                                family: 'Outfit'
                            },

                            borderColor:
                                corHex + '60',

                            borderWidth: 1.5,

                            padding: 16,

                            displayColors: false,

                            mode: 'index',

                            intersect: false,

                            callbacks: {

                                label: (context) => {

                                    let val =
                                        context.parsed.y;

                                    let sinal =
                                        val > 0
                                            ? '+'
                                            : '';

                                    return (
                                        sinal +
                                        val.toFixed(1) +
                                        ' ' +
                                        unidade +
                                        ' (Variação)'
                                    );
                                }
                            }
                        }
                    },

                    scales: {

                        y: {

                            suggestedMin: -10,

                            suggestedMax: 10,

                            grid: {
                                color:
                                    'rgba(255,255,255,0.03)',

                                zeroLineColor:
                                    'rgba(255,255,255,0.3)',

                                zeroLineWidth: 2,

                                drawBorder: false
                            },

                            ticks: {

                                color:
                                    '#64748B',

                                font: {
                                    family: 'Outfit',
                                    size: 12
                                },

                                padding: 15,

                                maxTicksLimit: 7
                            }
                        },

                        x: {

                            grid: {

                                color:
                                    'rgba(255,255,255,0.03)',

                                drawBorder: false,

                                borderDash: [
                                    5,
                                    5
                                ]
                            },

                            ticks: {

                                color:
                                    '#64748B',

                                font: {
                                    family: 'Outfit',
                                    size: 12
                                },

                                padding: 10
                            }
                        }
                    },

                    interaction: {
                        mode: 'nearest',
                        axis: 'x',
                        intersect: false
                    }
                }
            }
        );


    modal.classList.add('ativo');
}


function fecharModalSensor() {

    const modal =
        document.getElementById(
            'modalSensor'
        );

    if (modal) {
        modal.classList.remove(
            'ativo'
        );
    }
}


window.addEventListener('click', (e) => {

    const modalProd =
        document.getElementById(
            'modalProduto'
        );

    const modalMapa =
        document.getElementById(
            'modalMapa'
        );

    const modalSensor =
        document.getElementById(
            'modalSensor'
        );


    if (e.target === modalProd) {
        fecharModal();
    }

    if (e.target === modalMapa) {
        fecharModalMapa();
    }

    if (e.target === modalSensor) {
        fecharModalSensor();
    }
});


// ==========================================================
// ESP32 VIA WI-FI
// ==========================================================

const statusElEstufa =
    document.getElementById(
        'statusConexao'
    );


const btnConectarUSB =
    document.getElementById(
        'btnConectarUSB'
    );


// Endereço fixo do ponto de acesso criado pelo ESP32.
// O ESP32 usa WiFi.softAP() com o IP padrão 192.168.4.1.
const ESP32_BASE_URL = "http://192.168.4.1";
const ESP32_SENSOR_URL = `${ESP32_BASE_URL}/api/sensor`;
const ESP32_TIMEOUT_MS = 4500;
const ESP32_INTERVALO_MS = 2000;

// Controle do monitoramento e prevenção de requisições sobrepostas.
let intervaloSensor = null;
let requisicaoESP32EmAndamento = false;
let ultimaFalhaESP32Registrada = 0;
let ultimoEstadoESP32 = null;

// Última telemetria recebida.
let ultimaTelemetriaESP32 = null;


// ==========================================================
// PH SIMULADO
// ==========================================================
// O pH não é medido por sensor físico.
// Ele acompanha pequenas mudanças da temperatura e/ou EC.

let phSimulado = 6.50;

let ultimaTemperatura = null;
let ultimoEC = null;

function atualizarPeloComportamentoDosSensores(temperaturaAtual, ecAtual) {

    // Primeira leitura: apenas salva os valores.
    if (
        ultimaTemperatura === null ||
        ultimoEC === null
    ) {
        ultimaTemperatura = temperaturaAtual;
        ultimoEC = ecAtual;

        return;
    }

    const mudouTemperatura =
        temperaturaAtual !== ultimaTemperatura;

    const mudouEC =
        ecAtual !== ultimoEC;

    // Só altera o pH quando temperatura OU EC mudarem.
    if (mudouTemperatura || mudouEC) {

        const diferencaTemperatura =
            temperaturaAtual - ultimaTemperatura;

        const diferencaEC =
            ecAtual - ultimoEC;

        // Pequena influência dos sensores no pH simulado.
        let variacao = 0;

        if (Math.abs(diferencaTemperatura) > 0) {
            variacao += diferencaTemperatura * 0.015;
        }

        if (Math.abs(diferencaEC) > 0) {

            // Normaliza a influência da EC para evitar
            // mudanças exageradas no pH.
            variacao +=
                (diferencaEC / 100) * 0.01;
        }

        // Adiciona uma pequena oscilação natural.
        variacao +=
            (Math.random() * 0.02) - 0.01;

        // Limita a mudança por atualização.
        if (variacao > 0.05) {
            variacao = 0.05;
        }

        if (variacao < -0.05) {
            variacao = -0.05;
        }

        phSimulado += variacao;


        // Mantém o pH dentro da faixa definida.
        if (phSimulado < 5.80) {
            phSimulado = 5.80;
        }

        if (phSimulado > 7.20) {
            phSimulado = 7.20;
        }


        atualizarUI(
            "phSimulado",
            phSimulado.toFixed(2),
            "pH"
        );


        adicionarLogTerminal(
            `pH simulado ajustado: ${phSimulado.toFixed(2)}`,
            "system"
        );
    }


    // Guarda a leitura atual para a próxima comparação.
    ultimaTemperatura = temperaturaAtual;
    ultimoEC = ecAtual;
}


// ==========================================================
// ATUALIZA OS CARDS
// ==========================================================

const atualizarUI = (
    idElemento,
    valorNovo,
    unidade = ""
) => {

    const elemento =
        document.getElementById(
            idElemento
        );


    if (!elemento) {
        return;
    }


    const valorCompletoFormatado =
        unidade
            ? `${valorNovo} <span>${unidade}</span>`
            : valorNovo;


    if (
        elemento.innerHTML ===
        valorCompletoFormatado
    ) {
        return;
    }


    elemento.style.opacity =
        "0";


    setTimeout(() => {

        elemento.innerHTML =
            valorCompletoFormatado;

        elemento.style.opacity =
            "1";

    }, 300);
};


// ==========================================================
// STATUS
// ==========================================================

function atualizarStatus(
    online,
    texto
) {

    if (!statusElEstufa) {
        return;
    }


    statusElEstufa.className =
        online
            ? "status-indicator online"
            : "status-indicator offline";


    statusElEstufa.innerHTML = `
        <div class="status-dot"></div>
        <span class="status-text">${texto}</span>
    `;
}


// ==========================================================
// TERMINAL
// ==========================================================

function adicionarLogTerminal(
    mensagem,
    tipo = ""
) {

    const terminal =
        document.getElementById(
            "usbTerminalLog"
        );


    if (!terminal) {
        return;
    }


    const linha =
        document.createElement(
            "div"
        );


    linha.className =
        `log-line ${tipo}`;


    linha.textContent =
        mensagem;


    terminal.appendChild(
        linha
    );


    terminal.scrollTop =
        terminal.scrollHeight;


    while (
        terminal.children.length > 100
    ) {

        terminal.removeChild(
            terminal.firstChild
        );
    }
}


// ==========================================================
// BUSCA DADOS REAIS DO ESP32
// ==========================================================

async function buscarDadosESP32() {

    // Evita duas requisições simultâneas quando a rede está lenta.
    if (requisicaoESP32EmAndamento) {
        return false;
    }

    requisicaoESP32EmAndamento = true;
    const controlador = new AbortController();
    const timeout = setTimeout(
        () => controlador.abort(),
        ESP32_TIMEOUT_MS
    );

    try {
        const resposta = await fetch(ESP32_SENSOR_URL, {
            method: "GET",
            mode: "cors",
            cache: "no-store",
            credentials: "omit",
            headers: { "Accept": "application/json" },
            signal: controlador.signal
        });

        if (!resposta.ok) {
            throw new Error(`HTTP ${resposta.status}`);
        }

        const dados = await resposta.json();
        const camposObrigatorios = [
            "tempSolo",
            "umiSoloRaw",
            "ecRaw",
            "sensorOnline"
        ];

        if (
            !dados ||
            typeof dados !== "object" ||
            !camposObrigatorios.every(campo => campo in dados)
        ) {
            throw new Error("Resposta da API do ESP32 está incompleta.");
        }

        console.log("Dados recebidos do ESP32:", dados);

        if (
            Number.isFinite(Number(dados.tempSolo)) &&
            Number.isFinite(Number(dados.ecRaw))
        ) {
            atualizarPeloComportamentoDosSensores(
                Number(dados.tempSolo),
                Number(dados.ecRaw)
            );
        }

        ultimaTelemetriaESP32 = {
            ...dados,
            phSimulado: Number(phSimulado.toFixed(2)),
            phSimuladoStatus: "SIMULADO - não medido por sensor físico"
        };

        // Temperatura do solo.
        if (Number.isFinite(Number(dados.tempSolo))) {
            atualizarUI(
                "tempSolo",
                Number(dados.tempSolo).toFixed(1),
                "°C"
            );
        }

        // Umidade do solo.
        if (Number.isFinite(Number(dados.umiSoloRaw))) {
            atualizarUI(
                "umiSoloRaw",
                Number(dados.umiSoloRaw).toFixed(1),
                "%"
            );
        }

        // Condutividade elétrica.
        if (Number.isFinite(Number(dados.ecRaw))) {
            atualizarUI(
                "ecRaw",
                Number(dados.ecRaw),
                "µS/cm"
            );
        }

        atualizarUI(
            "phSimulado",
            phSimulado.toFixed(2),
            "pH"
        );

        const sensorEstaOnline = dados.sensorOnline === true;
        atualizarStatus(
            sensorEstaOnline,
            sensorEstaOnline ? "ESP32 Conectado" : "ESP32 conectado — sensor offline"
        );

        if (ultimoEstadoESP32 !== "online") {
            adicionarLogTerminal(
                "Comunicação com o ESP32 estabelecida. Recebendo telemetria.",
                "system"
            );
        }
        ultimoEstadoESP32 = "online";

        adicionarLogTerminal(JSON.stringify(ultimaTelemetriaESP32));
        return true;

    } catch (erro) {
        console.error("Erro ao comunicar com ESP32:", erro);
        atualizarStatus(false, "ESP32 Desconectado");

        // Registra a orientação no terminal no máximo a cada 10 segundos.
        const agora = Date.now();
        if (ultimoEstadoESP32 !== "offline" || agora - ultimaFalhaESP32Registrada >= 10000) {
            const detalhe = erro && erro.name === "AbortError"
                ? "Tempo de conexão esgotado."
                : (erro && erro.message ? erro.message : "Falha de rede.");

            adicionarLogTerminal(
                `${detalhe} Conecte o dispositivo ao Wi-Fi FLORESTA-VIVA e mantenha a conexão mesmo sem internet.`,
                "system"
            );
            ultimoEstadoESP32 = "offline";
            ultimaFalhaESP32Registrada = agora;
        }

        return false;

    } finally {
        clearTimeout(timeout);
        requisicaoESP32EmAndamento = false;
    }
}

// ==========================================================
// INICIA MONITORAMENTO
// ==========================================================

function iniciarMonitoramentoESP32() {

    if (
        intervaloSensor !== null
    ) {
        return;
    }


    adicionarLogTerminal(
        "Iniciando comunicação com http://192.168.4.1/api/sensor...",
        "system"
    );
    adicionarLogTerminal(
        "Antes de conectar: entre no Wi-Fi FLORESTA-VIVA (senha: Floresta123). Se o celular avisar que a rede não tem internet, escolha permanecer conectado.",
        "system"
    );


    atualizarStatus(
        false,
        "Conectando..."
    );


    // Faz leitura imediatamente
    buscarDadosESP32();


    // Temperatura, umidade e EC
    // atualizados a cada 2 segundos.
    intervaloSensor =
        setInterval(
            buscarDadosESP32,
            ESP32_INTERVALO_MS
        );


    // pH simulado muda a cada 10 segundos.
}


// ==========================================================
// BOTÃO
// ==========================================================

if (
    btnConectarUSB
) {

    btnConectarUSB.addEventListener(
        'click',
        () => {
            iniciarMonitoramentoESP32();
            buscarDadosESP32();
        }
    );
}


// ==========================================================
// INÍCIO AUTOMÁTICO
// ==========================================================

window.addEventListener(
    "load",
    () => {
        // Só inicia a telemetria na página do painel da estufa.
        if (!statusElEstufa) {
            return;
        }

        atualizarUI("phSimulado", "--", "pH");

        setTimeout(
            iniciarMonitoramentoESP32,
            500
        );
    }
);

// ==========================================================
// GROQ / S.A.P.O
// ==========================================================

// A integração remota da Groq foi desativada no pacote offline.
// Nunca inclua credenciais privadas em JavaScript distribuído ao usuário.
const API_KEY_GROQ = "";


// ==========================================================
// INSTRUÇÃO DO SISTEMA
// ==========================================================

const INSTRUCAO_SISTEMA = `
Você é uma IA integrada a um sistema de monitoramento do solo.

Analise os dados de temperatura, umidade e condutividade elétrica
coletados pelo sensor.

Identifique se os valores estão baixos, adequados ou elevados
e destaque possíveis alterações ou situações que mereçam atenção.

Quando houver histórico, compare as medições para identificar tendências.

Explique os resultados de forma clara e objetiva,
sem inventar dados ou informações.

Caso os dados sejam insuficientes ou inconsistentes,
informe o usuário.

Forneça apenas recomendações gerais baseadas nos dados disponíveis,
com o objetivo de facilitar a compreensão e o acompanhamento
das condições do solo.
`;


// ==========================================================
// HISTÓRICO
// ==========================================================

let historicoChatIA = [];


// ==========================================================
// ABRIR S.A.P.O
// ==========================================================

function abrirModalIA() {

    const modal =
        document.getElementById(
            'modalIA'
        );


    const input =
        document.getElementById(
            'iaInputText'
        );


    if (modal) {

        modal.classList.add(
            'ativo'
        );
    }


    if (input) {

        input.focus();
    }
}


// ==========================================================
// FECHAR S.A.P.O
// ==========================================================

function fecharModalIA() {

    const modal =
        document.getElementById(
            'modalIA'
        );


    if (modal) {

        modal.classList.remove(
            'ativo'
        );
    }
}


// ==========================================================
// RESIZE INPUT
// ==========================================================

function autoResize(textarea) {

    textarea.style.height =
        'auto';


    textarea.style.height =
        (
            textarea.scrollHeight
        ) +
        'px';
}


// ==========================================================
// LIMPAR MEMÓRIA
// ==========================================================

function limparMemoriaIA() {

    historicoChatIA =
        [];


    const chatBox =
        document.getElementById(
            'iaChatBox'
        );


    if (!chatBox) {
        return;
    }


    chatBox.innerHTML = `
        <div class="ia-msg bot fade-up">

            <div class="msg-avatar">
                <i class="fa-solid fa-eraser"></i>
            </div>

            <div class="msg-content">

                <h4>
                    Memória Purgada
                </h4>

                <p>
                    O contexto anterior foi apagado.
                    O motor S.A.P.O está pronto para iniciar
                    uma nova análise de telemetria do zero.
                </p>

            </div>

        </div>
    `;
}


// ==========================================================
// ENVIAR MENSAGEM PARA A S.A.P.O
// ==========================================================

async function enviarMensagemIA() {

    const inputField =
        document.getElementById(
            'iaInputText'
        );


    const sendBtn =
        document.getElementById(
            'iaSendBtn'
        );


    const chatBox =
        document.getElementById(
            'iaChatBox'
        );


    if (
        !inputField ||
        !sendBtn ||
        !chatBox
    ) {
        return;
    }


    const textoUsuario =
        inputField.value.trim();


    if (!textoUsuario) {
        return;
    }


    // ==================================================
    // MENSAGEM DO USUÁRIO
    // ==================================================

    chatBox.innerHTML += `
        <div class="ia-msg user fade-up">

            <div class="msg-avatar">
                <i class="fa-solid fa-user-astronaut"></i>
            </div>

            <div class="msg-content">

                <h4>
                    Operador
                </h4>

                <p>
                    ${textoUsuario.replace(
                        /\n/g,
                        '<br>'
                    )}
                </p>

            </div>

        </div>
    `;


    historicoChatIA.push({
        role: "user",
        content: textoUsuario
    });


    inputField.value =
        '';


    inputField.style.height =
        'auto';


    chatBox.scrollTop =
        chatBox.scrollHeight;


    // ==================================================
    // LOADING
    // ==================================================

    const botMsgId =
        "ia-loader-" +
        Date.now();


    chatBox.innerHTML += `
        <div
            class="ia-msg bot fade-up"
            id="${botMsgId}"
        >

            <div
                class="msg-avatar"
                style="
                    border-color: #10B981;
                    color: #10B981;
                "
            >

                <i
                    class="fa-solid fa-microchip fa-fade"
                ></i>

            </div>


            <div
                class="msg-content"
                style="
                    border-color:
                    rgba(16, 185, 129, 0.3);
                "
            >

                <h4>
                    Processando...
                </h4>

                <p>
                    GPT-OSS 20B compilando
                    os dados em alta velocidade...
                </p>

            </div>

        </div>
    `;


    chatBox.scrollTop =
        chatBox.scrollHeight;


    sendBtn.disabled =
        true;


    try {

        // ==================================================
        // VERIFICA CHAVE
        // ==================================================

        if (
            !API_KEY_GROQ ||
            API_KEY_GROQ ===
            "COLE_SUA_NOVA_CHAVE_GROQ_AQUI"
        ) {

            throw new Error(
                "A IA da Groq depende de internet e de um backend seguro. Ela foi desativada neste pacote offline; não coloque uma chave de API no JavaScript do aplicativo."
            );
        }


        // ==================================================
        // TELEMETRIA PARA IA
        // ==================================================

        const dadosSensorParaIA =
            ultimaTelemetriaESP32

                ? `

TELEMETRIA MAIS RECENTE DO SENSOR E DA DEMONSTRAÇÃO:

${JSON.stringify(
    ultimaTelemetriaESP32
)}

Observação:
phSimulado é fictício e NÃO é uma leitura física de pH.
`

                : `

TELEMETRIA DO SENSOR:
indisponível no momento.

Não invente valores.
`;


        // ==================================================
        // MENSAGENS
        // ==================================================

        const mensagensGroq = [

            {
                role:
                    "system",

                content:
                    INSTRUCAO_SISTEMA +
                    dadosSensorParaIA
            },

            ...historicoChatIA
        ];


        // ==================================================
        // API GROQ
        // ==================================================

        const resposta =
            await fetch(
                'https://api.groq.com/openai/v1/chat/completions',
                {
                    method:
                        'POST',

                    headers: {

                        'Authorization':
                            `Bearer ${API_KEY_GROQ}`,

                        'Content-Type':
                            'application/json'
                    },

                    body:
                        JSON.stringify({

                            model:
                                "openai/gpt-oss-20b",

                            messages:
                                mensagensGroq,

                            temperature:
                                0.5
                        })
                }
            );


        // ==================================================
        // LÊ RESPOSTA
        // ==================================================

        const dados =
            await resposta
                .json()
                .catch(
                    () => null
                );


        // ==================================================
        // ERRO DA API
        // ==================================================

        if (
            !resposta.ok
        ) {

            const mensagemAPI =

                dados?.error?.message ||

                dados?.message ||

                resposta.statusText ||

                "Erro desconhecido da API Groq.";


            throw new Error(
                `Groq HTTP ${resposta.status}: ${mensagemAPI}`
            );
        }


        // ==================================================
        // VALIDA RESPOSTA
        // ==================================================

        if (
            !dados?.choices?.[0]?.message ||
            typeof
            dados.choices[0]
                .message.content !==
            "string"
        ) {

            throw new Error(
                "A Groq respondeu em um formato inesperado."
            );
        }


        const textoRespostaIA =
            dados
                .choices[0]
                .message
                .content;


        // ==================================================
        // SALVA RESPOSTA
        // ==================================================

        historicoChatIA.push({

            role:
                "assistant",

            content:
                textoRespostaIA
        });


        // ==================================================
        // MOSTRA RESPOSTA
        // ==================================================

        const loaderDiv =
            document.getElementById(
                botMsgId
            );


        if (!loaderDiv) {
            return;
        }


        loaderDiv
            .querySelector(
                '.msg-avatar'
            )
            .innerHTML =
                '<i class="fa-solid fa-robot"></i>';


        loaderDiv
            .querySelector(
                '.msg-avatar'
            )
            .style =
                '';


        loaderDiv
            .querySelector(
                '.msg-content'
            )
            .style =
                '';


        loaderDiv
            .querySelector(
                '.msg-content'
            )
            .innerHTML = `

                <h4>
                    Relatório Técnico
                </h4>

                <div>
                    ${formatarMarkdownSimplificado(
                        textoRespostaIA
                    )}
                </div>

        `;


    } catch (error) {

        console.error(
            "Erro detalhado na API do Groq:",
            error
        );


        const loaderDiv =
            document.getElementById(
                botMsgId
            );


        if (loaderDiv) {

            loaderDiv
                .querySelector(
                    '.msg-content'
                )
                .innerHTML = `

                    <h4
                        style="
                            color: #EF4444;
                        "
                    >
                        Erro Crítico
                    </h4>

                    <p>
                        Falha técnica:
                        <strong>
                            ${error.message}
                        </strong>
                    </p>

                `;
        }


    } finally {

        sendBtn.disabled =
            false;


        chatBox.scrollTop =
            chatBox.scrollHeight;
    }
}


// ==========================================================
// ENTER
// ==========================================================

const campoIA =
    document.getElementById(
        'iaInputText'
    );


if (campoIA) {

    campoIA.addEventListener(
        'keydown',
        function(e) {

            if (
                e.key === 'Enter' &&
                !e.shiftKey
            ) {

                e.preventDefault();

                enviarMensagemIA();
            }
        }
    );
}


// ==========================================================
// MARKDOWN SIMPLIFICADO
// ==========================================================

function formatarMarkdownSimplificado(
    texto
) {

    let formatado =
        texto.replace(
            /\*\*(.*?)\*\*/g,
            '<strong style="color: #10B981;">$1</strong>'
        );


    formatado =
        formatado.replace(
            /\n/g,
            '<br>'
        );


    return formatado;
}