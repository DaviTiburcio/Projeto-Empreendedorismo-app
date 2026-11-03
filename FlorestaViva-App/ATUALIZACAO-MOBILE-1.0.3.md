# Floresta Viva — atualização mobile 1.0.3

Esta atualização melhora a interface em celulares e tablets sem alterar a comunicação com o ESP32.

## O que mudou

- Menu de navegação compacto com botão hambúrguer e painel recolhível.
- Layout da página inicial ajustado para telas estreitas.
- Cartões de produtos, textos, fotos e modais redimensionados.
- Páginas Quem Somos e Parceiros reorganizadas em uma coluna no celular.
- Dashboard IoT reorganizado em duas colunas de indicadores, com cartões menores e tipografia fluida.
- Botões do dashboard e do assistente S.A.P.O. compactados sem perder área mínima de toque.
- Modais e gráficos limitados à altura disponível da tela.
- Suporte a área segura do aparelho e preferência por movimento reduzido.
- Página inicial agora carrega o JavaScript necessário para o menu mobile.

## Atualizar no GitHub

O repositório já possui a estrutura `FlorestaViva-App` e o workflow na raiz. Para atualizar:

1. Extraia este ZIP no computador.
2. Abra a pasta `FlorestaViva-App` extraída.
3. No GitHub, entre na pasta `FlorestaViva-App` já existente no repositório.
4. Use **Add file → Upload files** e envie o conteúdo da pasta extraída, mantendo os diretórios `www`, `desktop`, `assets` e `scripts`.
5. Faça o commit das alterações.
6. Execute novamente o workflow em **Actions** para gerar o novo APK e o instalador Windows.

Não crie outra pasta `FlorestaViva-App` dentro da pasta já existente. Não apague nem mova o `.github/workflows` que fica na raiz do repositório.

## Arquivos principais alterados

- `www/style.css`
- `www/script.js`
- `www/index.html`
- `www/Empresas Parceiras.html` (idioma e título)
- `www` páginas HTML (viewport para área segura)
- `package.json` (versão 1.0.3)
