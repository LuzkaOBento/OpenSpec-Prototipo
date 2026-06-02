## Context
O aplicativo de meditação precisa de uma tela principal funcional que guie a respiração do usuário e controle o tempo da sessão. O projeto é novo, feito em Expo com TypeScript.

## Goals / Non-Goals

**Goals:**
- Implementar um timer regressivo de 5 minutos (300 segundos).
- Implementar uma animação de respiração (um círculo expandindo e contraindo).
- Ter botões de controle (Play/Pause).

**Non-Goals:**
- Não haverá persistência de sessões no banco de dados neste momento.
- Não haverá configurações de tempo personalizadas, apenas o fixo de 5 minutos.

## Decisions
- **Animações**: Usaremos o `Animated` da API nativa do React Native para controlar a escala do círculo, criando o efeito de respiração suave com duração de cerca de 4 segundos para inspirar e 4 para expirar.
- **Timer**: Usaremos `setInterval` ou `useEffect` no React para atualizar o tempo restante a cada segundo.
- **Estilo**: StyleSheet do React Native com fundo escuro (ex: `#1a1a2e`).

## Risks / Trade-offs
- **Risco**: Animações podem causar queda de frame em dispositivos mais antigos.
  **Mitigação**: Usaremos `useNativeDriver: true` nas animações de escala para delegar o processamento para a thread nativa.
