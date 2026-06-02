## Requisitos Adicionados

### Requisito: Interface do Timer de Meditação
O sistema DEVE exibir uma tela principal com um fundo escuro e calmo. Ele DEVE conter um círculo central de respiração pulsante e um cronômetro de 5 minutos com controles de iniciar/pausar.

#### Cenário: Estado Inicial
- **QUANDO** o usuário abre o aplicativo
- **ENTÃO** o timer mostra 05:00 e o círculo de respiração está estático

#### Cenário: Iniciando o Timer
- **QUANDO** o usuário clica no botão de iniciar (play)
- **ENTÃO** o timer começa a contagem regressiva e o círculo de respiração inicia sua animação pulsante

#### Cenário: Pausando o Timer
- **QUANDO** o usuário clica no botão de pausar enquanto o timer está rodando
- **ENTÃO** o timer para a contagem e a animação do círculo de respiração pausa

#### Cenário: Conclusão do Timer
- **QUANDO** o timer chega a 00:00
- **ENTÃO** o timer para, o círculo de respiração para, e uma notificação ou som de conclusão (opcional) pode tocar
