# Bingo da Virada 2027

Sorteador de bingo em uma página, adaptado do código anteriormente inspecionado do site original. Não requer instalação ou compilação.

## Funcionalidades

- Sorteio manual ou automático sem repetição, com intervalos de 5, 10, 15, 20, 30 e 60 segundos (15 s padrão).
- Iniciar, pausar e retomar a contagem regressiva. O modo automático pausa ao mudar de aba e encerra ao esgotar os números.
- Painéis de 75, 90 ou 100 números, sem letras ou faixa de histórico.
- Os 100 MP3 de locução originais estão na pasta `audio/`. A reprodução utiliza os arquivos locais, sem síntese de voz do navegador.
- Repetir anúncio, efeito breve, modo tela cheia, desfazer e reiniciar.
- Progresso salvo localmente. O modo automático não é reiniciado sozinho após recarregar a página.

## GitHub Pages

Página: https://samuelssan28.github.io/bingo/

Se necessário, em **Settings > Pages**, configure **Deploy from a branch**, `main`, `/ (root)`.

## Recuperação de áudio

Os 100 MP3 foram recuperados por requisições HTTP ao site original e enviados ao repositório. O acesso privado do site original foi restaurado. O utilitário e a execução do workflow de recuperação permanecem no repositório como documentação; não é preciso executá-los novamente.

O site original continua independente desta cópia.
