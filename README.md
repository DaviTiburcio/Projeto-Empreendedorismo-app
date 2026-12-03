# 🌳 Floresta Viva

### Tecnologia, sustentabilidade e monitoramento inteligente da agricultura

O **Floresta Viva** é um projeto de empreendedorismo e inovação
tecnológica que busca integrar sustentabilidade, valorização de produtos
da Amazônia e tecnologia aplicada ao monitoramento agrícola.

O projeto reúne um site institucional, um aplicativo multiplataforma e
um sistema de monitoramento IoT desenvolvido com ESP32, sensores e
comunicação RS485/Modbus.

------------------------------------------------------------------------

# 📑 Sumário

1.  [Sobre o projeto](#-sobre-o-projeto)
2.  [Objetivos](#-objetivos)
3.  [Estrutura do projeto](#-estrutura-do-projeto)
4.  [Tecnologias utilizadas](#-tecnologias-utilizadas)
5.  [Site institucional](#-site-institucional)
6.  [Dashboard IoT](#-dashboard-iot)
7.  [Sistema eletrônico e ESP32](#-sistema-eletrônico-e-esp32)
8.  [Comunicação entre hardware e
    software](#-comunicação-entre-hardware-e-software)
9.  [Aplicativo](#-aplicativo)
10. [Instalação e execução](#-instalação-e-execução)
11. [Compilação e distribuição](#-compilação-e-distribuição)
12. [Funcionamento offline](#-funcionamento-offline)
13. [Possíveis melhorias](#-possíveis-melhorias)

------------------------------------------------------------------------

# 🌱 Sobre o projeto

O Floresta Viva é uma iniciativa que combina empreendedorismo,
tecnologia e responsabilidade ambiental.

Sua estrutura tecnológica é dividida em três componentes principais:

-   **Plataforma institucional:** apresenta o projeto, seus produtos,
    parceiros e objetivos.
-   **Sistema IoT:** coleta informações relacionadas às condições do
    solo por meio de sensores.
-   **Aplicativo:** permite acessar a plataforma em computadores e
    dispositivos móveis.

O sistema de monitoramento utiliza um ESP32 para criar uma rede Wi-Fi
própria, permitindo que computadores e celulares se conectem diretamente
ao equipamento e recebam informações dos sensores sem depender de uma
conexão com a internet.

# 🎯 Objetivos

-   Desenvolver uma plataforma digital para apresentar o projeto.
-   Valorizar produtos e iniciativas relacionadas à sustentabilidade.
-   Integrar tecnologias de automação e monitoramento agrícola.
-   Monitorar parâmetros físicos e elétricos do solo.
-   Disponibilizar informações dos sensores em tempo real.
-   Permitir o funcionamento local sem necessidade de internet.
-   Facilitar o acesso ao sistema por computadores e dispositivos
    móveis.

------------------------------------------------------------------------

# 📁 Estrutura do projeto

A organização lógica do projeto contempla os seguintes componentes:

``` text
Projeto-Empreendedorismo-app/
│
├── .github/
│   └── workflows/
│       └── build-release.yml
│
├── FlorestaViva-App/
│   │
│   ├── www/
│   │   ├── index.html
│   │   ├── sobre.html
│   │   ├── produtos.html
│   │   ├── Empresas Parceiras.html
│   │   ├── estufa.html
│   │   ├── style.css
│   │   ├── script.js
│   │   └── assets/
│   │
│   ├── desktop/
│   │
│   ├── scripts/
│   │
│   ├── package.json
│   ├── capacitor.config.json
│   └── README.md
│
├── Firmware-ESP32/
│   └── FlorestaViva.ino
│
└── README.md
```

**Observação:** essa é a organização lógica/documental proposta. Os
nomes e a presença de cada arquivo devem ser conferidos com a versão
final do repositório.

------------------------------------------------------------------------

# 💻 Tecnologias utilizadas

  Tecnologia       Aplicação
  ---------------- ----------------------------------------------------
  HTML5            Estrutura das páginas
  CSS3             Estilização e responsividade
  JavaScript       Interatividade e comunicação
  C++              Programação do ESP32
  Arduino IDE      Desenvolvimento e gravação do firmware
  ESP32            Controle do sistema IoT
  RS485            Comunicação com o sensor
  Modbus RTU       Protocolo de comunicação industrial
  Node.js          Ambiente de execução e construção do aplicativo
  Capacitor        Integração da aplicação web com plataformas móveis
  Electron         Empacotamento da aplicação desktop
  GitHub Actions   Automação de builds e releases

------------------------------------------------------------------------

# 🌐 Site institucional

O site é desenvolvido com HTML, CSS e JavaScript, sendo responsável por
apresentar as informações do Floresta Viva.

## 1. Página inicial --- `index.html`

Apresenta a identidade visual do projeto, seus objetivos e os principais
elementos institucionais.

Possui: - Navegação principal. - Apresentação do projeto. - Seção de
destaque. - Botões de navegação. - Elementos visuais relacionados à
sustentabilidade.

## 2. Quem Somos --- `sobre.html`

Apresenta a identidade do projeto, sua proposta e informações
institucionais.

Inclui: - Apresentação da equipe. - Informações sobre a iniciativa. -
Elementos visuais e institucionais. - Links de contato e redes sociais.

## 3. Produtos --- `produtos.html`

Página dedicada à apresentação dos produtos comercializados pelo
projeto.

Inclui: - Cards de produtos. - Imagens ilustrativas. - Informações e
descrições. - Preços. - Janelas modais com informações detalhadas.

Entre os produtos apresentados estão referências a produtos amazônicos,
como cupuaçu e castanha.

## 4. Empresas Parceiras --- `Empresas Parceiras.html`

Apresenta organizações que participam da iniciativa e colaboram com sua
estrutura comercial e logística.

Parceiros apresentados: - Grupo Expresso 24h. - Frost House -- Ice Cream
& Açaí. - AmPm. - Ipiranga.

------------------------------------------------------------------------

# 📡 Dashboard IoT

O arquivo `estufa.html` concentra a interface de monitoramento
inteligente do Floresta Viva.

Sua função é apresentar os dados coletados pelo sensor conectado ao
ESP32.

O painel possui uma interface tecnológica com elementos visuais de
monitoramento, indicadores de conexão, gráficos e cartões de telemetria.

## Sensores monitorados

  Parâmetro                Identificação   Unidade
  ------------------------ --------------- ---------
  Temperatura do solo      `tempSolo`      °C
  Umidade do solo          `umiSoloRaw`    \%
  Condutividade elétrica   `ecRaw`         µS/cm
  pH do solo               `phSimulado`    pH

**Importante:** o pH apresentado atualmente é simulado por software. Ele
não representa uma medição realizada por um sensor físico de pH.

## Recursos do dashboard

-   Visualização dos dados em cartões.
-   Indicador de conexão com o ESP32.
-   Atualização automática dos valores.
-   Gráficos com Chart.js.
-   Janelas modais para informações dos sensores.
-   Terminal de comunicação.
-   Área de geolocalização do protótipo.
-   Assistente S.A.P.O. para relatórios.

Algumas funcionalidades, como os dados históricos e o assistente,
possuem componentes de interface e devem ser diferenciadas das medições
físicas efetivamente realizadas.

------------------------------------------------------------------------

# 🔌 Sistema eletrônico e ESP32

O hardware utiliza um ESP32 como controlador central da comunicação com
o sensor.

O ESP32 é responsável por: 1. Inicializar a comunicação serial. 2.
Controlar o transceptor RS485. 3. Solicitar informações ao sensor por
Modbus RTU. 4. Processar os registradores recebidos. 5. Criar uma rede
Wi-Fi própria. 6. Disponibilizar os dados por meio de um servidor HTTP.

## Componentes principais

-   ESP32.
-   Sensor de umidade, temperatura e condutividade elétrica do solo com
    comunicação RS485.
-   Módulo conversor RS485/MAX485.
-   Alimentação elétrica adequada.
-   Cabos de conexão.

## Conexões do ESP32

  ESP32                    Módulo RS485
  ------------------------ ----------------
  GPIO 16 (RX2)            RO
  GPIO 17 (TX2)            DI
  GPIO 4                   DE e RE juntos
  GND                      GND
  Alimentação compatível   VCC

O sensor é conectado ao barramento RS485 por meio dos terminais A e B.

A alimentação do sensor e do transceptor deve respeitar suas respectivas
especificações elétricas. A interface serial do ESP32 trabalha com
lógica de 3,3 V.

## Comunicação Modbus

O firmware utiliza a biblioteca `ModbusMaster`.

Configuração utilizada no firmware de referência:

  Parâmetro                     Configuração
  ----------------------------- --------------
  Endereço Modbus               1
  Velocidade                    4800 baud
  Formato serial                8N1
  Registrador inicial           `0x0000`
  Quantidade de registradores   3
  Intervalo de leitura          2 segundos

Os registradores são interpretados da seguinte maneira:

  Registrador   Informação               Conversão
  ------------- ------------------------ -----------------------
  0             Umidade                  Valor dividido por 10
  1             Temperatura              Valor dividido por 10
  2             Condutividade elétrica   Valor inteiro

------------------------------------------------------------------------

# 📶 Comunicação entre hardware e software

O ESP32 funciona como um ponto de acesso Wi-Fi independente.

Isso significa que ele cria sua própria rede, permitindo que o
aplicativo se comunique diretamente com o hardware.

## Rede Wi-Fi

  Configuração         Valor
  -------------------- -----------------
  SSID                 `FLORESTA-VIVA`
  Senha                `Floresta123`
  IP padrão do ESP32   `192.168.4.1`
  Protocolo            HTTP

O computador ou celular deve estar conectado à rede criada pelo ESP32.

## API do sensor

O ESP32 disponibiliza os dados por meio do endpoint:

``` text
http://192.168.4.1/api/sensor
```

A resposta é fornecida em JSON.

Exemplo:

``` json
{
  "tempSolo": 25.5,
  "umiSoloRaw": 65.0,
  "ecRaw": 1200,
  "sensorOnline": true
}
```

### Descrição dos campos

  Campo            Descrição
  ---------------- ------------------------------------
  `tempSolo`       Temperatura do solo
  `umiSoloRaw`     Umidade do solo
  `ecRaw`          Condutividade elétrica
  `sensorOnline`   Estado da comunicação com o sensor

A API utiliza cabeçalho CORS para permitir as requisições realizadas
pelo JavaScript da aplicação.

## Fluxo de funcionamento

``` text
SENSOR DO SOLO
      |
      v
   RS485
      |
      v
   ESP32
      |
      v
  MODBUS RTU
      |
      v
 PROCESSAMENTO
      |
      v
 SERVIDOR HTTP
      |
      v
 REDE WI-FI LOCAL
      |
      v
 APLICATIVO FLORESTA VIVA
      |
      v
 DASHBOARD IoT
```

O aplicativo consulta a API e atualiza os valores exibidos na interface.

A consulta é realizada automaticamente a cada dois segundos.

------------------------------------------------------------------------

# 📱 Aplicativo

O aplicativo utiliza a estrutura web existente como base, permitindo
reaproveitar grande parte do código HTML, CSS e JavaScript.

O objetivo é disponibilizar a plataforma em diferentes sistemas
operacionais.

## Plataformas pretendidas

  -----------------------------------------------------------------------
  Plataforma                          Formato
  ----------------------------------- -----------------------------------
  Windows                             Instalador `.exe`

  Android                             Aplicativo `.apk`

  iOS                                 Aplicativo para instalação por meio
                                      do fluxo de desenvolvimento e
                                      distribuição da Apple
  -----------------------------------------------------------------------

A integração utiliza Capacitor para a versão móvel e Electron para a
versão desktop, conforme a configuração do projeto.

## Vantagens da arquitetura

-   Reaproveitamento do código original.
-   Interface compartilhada entre plataformas.
-   Menor duplicação de funcionalidades.
-   Possibilidade de integração com recursos nativos.
-   Distribuição de instaladores.

------------------------------------------------------------------------

# ⚙️ Instalação e execução

## Site

Para executar a versão web, basta abrir o arquivo:

``` text
index.html
```

em um navegador compatível.

Para testar o monitoramento IoT:

1.  Ligue o ESP32.
2.  Aguarde a inicialização da rede Wi-Fi.
3.  Conecte o computador ou celular à rede `FLORESTA-VIVA`.
4.  Abra o aplicativo ou a página do dashboard.
5.  Selecione a opção de conexão com o ESP32.
6.  Verifique os valores recebidos.

## Firmware ESP32

1.  Instale a Arduino IDE.
2.  Configure o suporte à placa ESP32.
3.  Instale a biblioteca `ModbusMaster`.
4.  Abra o firmware do projeto.
5.  Selecione a placa ESP32 correspondente.
6.  Escolha a porta serial.
7.  Grave o programa na placa.
8.  Abra o Monitor Serial para acompanhar as leituras.

## Aplicativo

Os instaladores disponibilizados nas Releases do GitHub permitem
instalar as versões compiladas do aplicativo.

------------------------------------------------------------------------

# 🏗️ Compilação e distribuição

O projeto utiliza GitHub Actions para automatizar a construção dos
instaladores.

O workflow está localizado em:

``` text
.github/workflows/build-release.yml
```

A automação contempla:

### Windows

-   Inicialização de ambiente Windows.
-   Instalação do Node.js.
-   Instalação das dependências.
-   Execução do comando de distribuição.
-   Geração do instalador `.exe`.
-   Armazenamento do artefato.

### Android

-   Inicialização de ambiente Linux.
-   Configuração do Node.js.
-   Configuração do Java.
-   Preparação do ambiente Android.
-   Integração com Capacitor.
-   Compilação do APK.
-   Armazenamento do artefato.

### GitHub Releases

Após a conclusão dos builds, os artefatos são reunidos para publicação
em uma Release.

A automação pode ser iniciada manualmente pelo GitHub Actions ou por
meio de tags de versão, conforme a configuração do workflow.

------------------------------------------------------------------------

# 📴 Funcionamento offline

Uma das características desejadas do Floresta Viva é a capacidade de
funcionar sem internet.

O monitoramento IoT não depende de internet porque a comunicação
acontece diretamente entre o dispositivo e o ESP32 por Wi-Fi local.

Entretanto, para que todas as páginas funcionem completamente offline, é
necessário manter os recursos utilizados localmente, incluindo:

-   Arquivos HTML.
-   Arquivos CSS.
-   Arquivos JavaScript.
-   Imagens e ícones.
-   Bibliotecas externas.
-   Fontes utilizadas pela interface.

Recursos atualmente referenciados por CDNs ou serviços externos, como
Chart.js, Font Awesome e Google Fonts, precisam ser disponibilizados
localmente para garantir funcionamento integral sem internet.

O acesso ao ESP32 também depende de o dispositivo estar conectado à rede
Wi-Fi criada por ele.

------------------------------------------------------------------------

# 🚀 Possíveis melhorias

-   Implementação de histórico persistente das medições.
-   Armazenamento local dos dados.
-   Exportação de relatórios em PDF e CSV.
-   Integração com sensores adicionais.
-   Implementação de um sensor físico de pH.
-   Melhorias na responsividade para dispositivos móveis.
-   Otimização do funcionamento completamente offline.
-   Melhorias na análise dos dados agrícolas.
-   Expansão da compatibilidade entre plataformas.

------------------------------------------------------------------------

# 🌳 Considerações finais

O Floresta Viva representa a integração entre desenvolvimento web,
eletrônica, automação e sustentabilidade.

A combinação de uma plataforma digital com um sistema de monitoramento
IoT permite transformar dados coletados diretamente do solo em
informações acessíveis por meio de uma interface intuitiva.

O projeto busca demonstrar como tecnologias acessíveis podem contribuir
para iniciativas de inovação, empreendedorismo e monitoramento
ambiental.

------------------------------------------------------------------------

**Projeto:** Floresta Viva\
**Repositório:**
[Projeto-Empreendedorismo-app](https://github.com/DaviTiburcio/Projeto-Empreendedorismo-app)\
**Desenvolvimento:** DaviTiburcio\
**Linguagens principais:** HTML, CSS, JavaScript e C++\
**Hardware principal:** ESP32
