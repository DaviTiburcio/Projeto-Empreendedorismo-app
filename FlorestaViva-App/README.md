# Floresta Viva — aplicativos para Windows e Android

Este projeto empacota o site original em HTML, CSS e JavaScript, reaproveitando páginas, estilos, scripts e imagens.

- **Windows:** Electron gera um instalador `.exe`.
- **Android:** Capacitor gera um arquivo `.apk` instalável.
- **iPhone/iOS:** exige uma compilação própria em macOS/Xcode e assinatura Apple. O `.exe` e o `.apk` não instalam no iPhone.

## Gerar os instaladores sem usar terminal ou comandos

Depois que esta pasta estiver publicada em um repositório do GitHub, você pode mandar o GitHub gerar os instaladores usando apenas a interface do site:

1. Abra o repositório no GitHub.
2. Entre na aba **Actions**.
3. Selecione **Build Floresta Viva installers** na lista à esquerda.
4. Clique em **Run workflow**.
5. Escolha a branch `main`, informe uma versão (por exemplo `1.0.1`) e clique novamente em **Run workflow**.
6. Aguarde a execução terminar. O GitHub publicará uma página em **Releases** com os arquivos para baixar.

Na página **Releases**, baixe:

- `Floresta Viva Setup ... .exe` para Windows. Abra o instalador e siga as etapas na tela.
- `app-debug.apk` para Android. Baixe no celular, abra o arquivo e confirme a instalação. O Android pode pedir que você autorize temporariamente a instalação de apps daquela fonte.

Não é necessário instalar Android Studio, Node.js ou executar comandos no computador para esse fluxo: o GitHub Actions faz a compilação nos servidores do GitHub.

### Como colocar este projeto no GitHub pela primeira vez, sem comandos

A forma mais simples é usar o aplicativo gráfico **GitHub Desktop**:

1. Instale o GitHub Desktop pelo site oficial: https://desktop.github.com/.
2. Abra-o e entre na sua conta GitHub.
3. Escolha **File → Add local repository** e selecione a pasta `FlorestaViva-App` descompactada.
4. Caso o programa informe que a pasta ainda não é um repositório, escolha a opção para criar um repositório nessa pasta.
5. Clique em **Publish repository** e publique no GitHub. Para manter o projeto privado, deixe desmarcada a opção de repositório público.
6. Abra o repositório no GitHub e siga os passos de **Actions** acima.

Essa publicação inicial é uma etapa única. Depois, você pode usar o botão **Run workflow** sempre que quiser criar outra versão.

## O que já está configurado

- As cinco páginas HTML originais, o CSS, o JavaScript e as imagens estão em `www/`.
- Electron está configurado para criar o instalador Windows com atalhos no Menu Iniciar e na Área de Trabalho.
- Capacitor está configurado para gerar o app Android.
- O workflow do GitHub Actions compila o `.exe` e o `.apk` e os anexa a uma Release.
- A versão Android do workflow é um APK de depuração, adequado para instalação pessoal e testes. Para publicação ampla, é melhor configurar uma assinatura Android própria.

## Funcionamento offline e limitações

A navegação local, as páginas, imagens, estilos, fontes, ícones e gráficos estão preparados para funcionar sem internet.

- **ESP32:** a leitura continua dependendo de o dispositivo estar acessível pela rede Wi-Fi local do ESP32. Dependendo das configurações de rede e permissões do Android, pode ser necessário ajustar o firmware e a configuração nativa.
- **Assistente Groq:** foi desativado porque depende de um serviço online. A chave que estava exposta no JavaScript foi removida do pacote; revogue essa chave no painel da Groq.
- **Mapa:** o mapa online foi substituído por uma visualização local das coordenadas.
- **Links externos:** redes sociais e outros sites só abrem com internet.

O aplicativo não tem banco de dados local nem sincronização. Os dados do painel vêm do ESP32 quando ele está acessível.

## Compilação manual (opcional, para desenvolvedores)

O fluxo normal recomendado é usar o GitHub Actions pela interface gráfica. Os comandos abaixo só são necessários para quem quiser compilar localmente.

Requisitos: Node.js 22+, Windows para o `.exe`; Android SDK/Java para o APK; macOS + Xcode para iOS.

```bash
npm install
npm run dist:windows
npm run cap:add:android
npm run android:debug
```
