# Rotinando — Protótipo Navegável de Jogo de Rotina Infantil (IHC)

Protótipo interativo em **React + Vite** baseado no projeto do Figma **Jogo de rotina para crianças (Rotinando)**, inspirado na mecânica e na linguagem visual tátil do Duolingo.

## Telas e Fluxos Implementados

1. **Configurações Iniciais (`Onboarding`)**: Boas-vindas, introdução do mascote e assistente em 3 passos (nome/faixa etária/narração, horário/turno da rotina e tarefas extras).
2. **Início (`Trilha de Rotina`)**: Missão Diária 1 com as 4 tarefas principais (*Escove os dentes!*, *Está na hora de banhar!*, *Se alimente!*, *Está na hora de dormir!*), Baú Surpresa, História & Quiz, Guia da Unidade e Missão Diária 2 desbloqueável.
3. **Execução e Feedback no Mundo Real**: Narração em português (`Web Speech API`), efeitos sonoros (`Web Audio API`), tela de saída do app (*"Saia do aplicativo e retorne quando completar a tarefa!"*), simulador de retorno, confirmação (`SIM` / `NÃO`), incentivo positivo e tela de **Recompensa**.
4. **Abas Complementares**:
   - **Missões & Medalhas** (`Quests`): progresso da missão do dia, resgate de baú e 6 medalhas desbloqueáveis.
   - **Avisos & Sequência** (`Feed`): streak semanal, resumo para a família e histórico recente.
   - **Perfil & Estúdio de Avatar** (`Customização`): avatar SVG personalizável em 6 categorias (corpo/pele, cabelo, expressão/olhos, óculos, chapéus e fundo) e ajustes da rotina.

## Como Executar Localmente

```bash
npm install
npm run dev
```

## Build de Produção (Vercel)

```bash
npm run build
```

O projeto já inclui `vercel.json` configurado para build automático no Vite (`dist/`).
