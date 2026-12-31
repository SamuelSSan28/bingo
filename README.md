# Bingo da Virada 2027

Sorteador de bingo em uma página, reconstruído a partir do código anteriormente inspecionado do site original. Não requer instalação ou compilação.

## Funcionalidades

- Sorteio manual ou automático sem repetição, com intervalos de 5, 10, 15, 20, 30 e 60 segundos (15 s padrão).
- Iniciar, pausar e retomar a contagem regressiva. O modo automático pausa ao mudar de aba e encerra ao esgotar os números.
- Painéis de 75, 90 ou 100 números, sem letras ou faixa de histórico.
- Áudio MP3 pré-gravado, repetir anúncio, efeito breve, modo tela cheia, desfazer e reiniciar.
- Progresso salvo localmente. O modo automático não é reiniciado sozinho após recarregar a página.

## Publicar pelo GitHub Pages

No repositório, abra **Settings > Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, a ramificação `main` e a pasta `/ (root)`. Salve e aguarde a publicação.

## MP3 originais

O repositório contém o código, mas ainda não os 100 MP3 originais: o ambiente de edição do site anterior estava indisponível. O sorteador tenta primeiro o arquivo local e depois o endereço do site anterior; a segunda tentativa pode falhar se a sessão privada do site não estiver acessível. Não há voz sintetizada pelo navegador.

Para recuperar os arquivos:

1. Abra o [site original](https://bingo-da-virada-2027.sprybean1024.chatgpt.site) no computador com a conta autorizada.
2. Abra o arquivo [recuperar-audios.js](recuperar-audios.js) neste repositório e copie seu conteúdo. Ele somente baixa os MP3 para um ZIP em seu próprio computador; não envia dados nem credenciais para terceiros.
3. No site original, abra as ferramentas de desenvolvedor e execute o código no console. O arquivo `audios-bingo.zip` será baixado após a recuperação dos clipes disponíveis.
4. Extraia o ZIP. Envie a pasta `audio` para a raiz deste repositório, mantendo os nomes `normal-1.mp3` a `normal-100.mp3` (adicione os arquivos que faltarem, se houver).

O site original continua independente desta cópia. Este repositório não publica nem modifica o site ChatGPT.
