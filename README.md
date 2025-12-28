# 🤖 Prisma AI Trading Assistant

**Robô de Análise de Trading com Visão Computacional e Inteligência Artificial**

Sistema completo de análise automatizada de Price Action para trading em tempo real, utilizando captura de tela, Gemini AI 1.5 Flash e síntese de voz.

![Prisma AI Trading](https://img.shields.io/badge/Status-Produ%C3%A7%C3%A3o-brightgreen) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue) ![React](https://img.shields.io/badge/React-18.2-61dafb) ![Gemini](https://img.shields.io/badge/Gemini-1.5--Flash-orange)

---

## 🎯 Características Principais

### 1. 👁️ Sensor de Captura (Visão Computacional)
- **API getDisplayMedia**: Captura a aba da corretora em tempo real
- **Resolução Fixa**: Canvas de 1280x720 pixels (otimizado para leitura de ativos)
- **Frequência de Scan**: Disparo automático no segundo 57 da vela M1
- **Performance**: Captura otimizada com `desynchronized` para baixa latência

### 2. 🧠 Motor de Inteligência (Gemini 1.5 Flash)
- **Modelo Flash**: Latência ultra-baixa (~1.5s por análise)
- **Temperatura 0.1**: IA "fria" e técnica - sem palpites, apenas fatos
- **Price Action Puro**: Foco em padrões de vela, sem análise fundamentalista
- **Padrões Detectados**:
  - ✅ **Rejeição**: Pavio longo (≥60%) em zonas chave = Reversão
  - ✅ **Fluxo**: Corpo forte (≥70%) sem pavio = Continuidade
  - ✅ **Indecisão**: Doji ou corpo pequeno = Neutro

### 3. 🔊 Sincronização e Voz (Feedback Imediato)
- **Speech Synthesis**: Alertas de voz em português brasileiro
- **Formato Direto**: "SINAL: COMPRA no EURUSD. Confiança: 92%"
- **Filtro de Ruído**: Limpa fila de áudio a cada análise (apenas a mais recente)
- **Alerta Sonoro**: Bip para sinais de alta confiança (≥80%)

---

## 🚀 Tecnologias

- **Frontend**: React 18.2 + TypeScript 5.2 + Vite 5.1
- **UI**: Tailwind CSS + shadcn/ui (componentes modernos)
- **IA**: Google Gemini 1.5 Flash
- **Captura**: getDisplayMedia API (Screen Capture)
- **Voz**: Web Speech API (Synthesis)
- **Análise**: Price Action + Padrões de Candlestick

---

## 📦 Instalação e Uso

### Pré-requisitos
- Node.js 18+ e npm
- API Key do Gemini ([Obter aqui](https://makersuite.google.com/app/apikey))
- Navegador moderno (Chrome, Edge, Opera)

### Passo 1: Clone e Instale
```bash
# Clone o repositório
git clone https://github.com/iaprisma3052/prisma-ai-assistant.git
cd prisma-ai-assistant

# Instale as dependências
npm install
```

### Passo 2: Configure (Opcional)
Crie um arquivo `.env` (opcional - pode configurar pela interface):
```bash
cp .env.example .env
# Edite .env e adicione sua API Key do Gemini
```

### Passo 3: Execute
```bash
# Modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

Acesse: `http://localhost:3000`

---

## 🎮 Como Usar

### 1️⃣ Configure a API Key do Gemini
- Acesse [Google AI Studio](https://makersuite.google.com/app/apikey)
- Crie uma API Key gratuita
- Cole no campo "API Key do Gemini" na interface
- Clique em "Configurar"

### 2️⃣ Inicie a Captura de Tela
- Clique em "Iniciar Captura"
- Selecione a **ABA** (não a tela inteira) da sua plataforma de trading
- Certifique-se que o gráfico M1 está visível

### 3️⃣ Configure o Ativo
- Digite o par no campo "Ativo para Análise" (ex: EURUSD, GBPUSD)
- Ajuste o "Segundo para Análise" se necessário (padrão: 57)

### 4️⃣ Inicie o Robô
- Clique em "Iniciar Robô"
- Aguarde o segundo configurado (57)
- O robô analisará automaticamente e falará o resultado

### 5️⃣ Acompanhe os Sinais
- **Análise ao Vivo**: Veja o último sinal em destaque
- **Histórico**: Todas as análises com estatísticas
- **Voz**: Escute os sinais automaticamente

---

## 🎯 Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────┐
│                    PRISMA AI ASSISTANT                   │
└─────────────────────────────────────────────────────────┘
                           │
            ┌──────────────┼──────────────┐
            ▼              ▼              ▼
   ┌────────────┐  ┌────────────┐  ┌────────────┐
   │  Screen    │  │   Gemini   │  │   Speech   │
   │  Capture   │  │  AI 1.5    │  │  Synthesis │
   │  Service   │  │   Flash    │  │   Service  │
   └────────────┘  └────────────┘  └────────────┘
         │                │                │
         └────────┬───────┴────────────────┘
                  ▼
        ┌──────────────────┐
        │   Automation     │
        │     Service      │
        │  (Orquestrador)  │
        └──────────────────┘
                  │
     ┌────────────┼────────────┐
     ▼            ▼            ▼
┌──────────┐ ┌──────────┐ ┌──────────┐
│ Control  │ │  Live    │ │ Analysis │
│  Panel   │ │ Analysis │ │ History  │
└──────────┘ └──────────┘ └──────────┘
```

### Serviços Principais

#### 📸 `screenCapture.service.ts`
- Captura frames em 1280x720 (otimizado)
- Converte para base64 PNG
- Suporta captura no segundo exato

#### 🧠 `gemini.service.ts`
- Inicializa Gemini 1.5 Flash
- Prompt focado em Price Action
- Retorna análise estruturada (signal, confidence, reasoning)

#### 🔊 `speech.service.ts`
- Síntese de voz em PT-BR
- Limpa fila a cada análise
- Alerta sonoro para alta confiança

#### 🤖 `automation.service.ts`
- Orquestra todo o fluxo
- Loop de verificação por segundo
- Dispara análise no segundo configurado
- Gerencia histórico e estatísticas

---

## ⚙️ Configurações Avançadas

### Segundo de Disparo
- **Padrão**: 57 (recomendado para M1)
- **Range**: 0-59
- **Motivo**: Captura próximo ao fechamento da vela

### Temperatura da IA
- **Padrão**: 0.1 (técnica e precisa)
- **Efeito**: Respostas determinísticas e matemáticas
- **Não recomendado**: Valores > 0.5 (IA começa a "opinar")

### Confiança Mínima
- **Alta**: ≥80% (sinais muito fortes)
- **Moderada**: 60-79% (sinais razoáveis)
- **Baixa**: <60% (cuidado, incerteza)

---

## 📊 Estatísticas e Métricas

O painel exibe:
- **Total**: Número de análises realizadas
- **Compras**: Sinais de entrada long
- **Vendas**: Sinais de entrada short
- **Neutros**: Mercado indeciso
- **Confiança Média**: Percentual médio de certeza
- **Alta Confiança**: Sinais com ≥80%

---

## ⚠️ Limitações e Avisos

### Limitações Técnicas
- ❌ **Não funciona em tela inteira**: Use captura de ABA
- ❌ **Requer gráfico limpo**: Evite muitos indicadores sobrepostos
- ❌ **Latência de ~2-3s**: Tempo entre captura e resultado
- ❌ **Apenas M1 otimizado**: Outros timeframes podem ter precisão reduzida

### Avisos Importantes
⚠️ **ESTE SISTEMA É PARA FINS EDUCACIONAIS**

- Trading envolve **risco financeiro significativo**
- A IA pode cometer erros de interpretação
- Sinais não garantem lucro
- **NUNCA opere com dinheiro que não pode perder**
- Use em conta demo primeiro
- Combine com sua própria análise e gestão de risco

---

## 🛠️ Desenvolvimento

### Estrutura de Pastas
```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes base (shadcn/ui)
│   ├── ControlPanel.tsx
│   ├── LiveAnalysis.tsx
│   └── AnalysisHistory.tsx
├── services/           # Lógica de negócio
│   ├── gemini.service.ts
│   ├── screenCapture.service.ts
│   ├── speech.service.ts
│   └── automation.service.ts
├── lib/                # Utilitários
│   └── utils.ts
├── App.tsx             # App principal
├── main.tsx            # Entry point
└── index.css           # Estilos globais
```

### Scripts Disponíveis
```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run preview  # Preview da build
npm run lint     # Linting do código
```

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Add: MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto é licenciado sob a [MIT License](LICENSE).

---

## 🙏 Créditos

- **Gemini AI**: Google Generative AI
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Styling**: Tailwind CSS

---

## 📞 Suporte

- **Issues**: [GitHub Issues](https://github.com/iaprisma3052/prisma-ai-assistant/issues)
- **Documentação**: Este README
- **API Gemini**: [Google AI Studio](https://makersuite.google.com/)

---

## 🎓 Recursos de Aprendizado

### Price Action
- 📚 [Price Action Trading Guide](https://www.babypips.com/learn/forex/price-action)
- 📚 [Candlestick Patterns](https://www.investopedia.com/trading/candlestick-charting-what-is-it/)

### Gemini AI
- 📚 [Gemini API Docs](https://ai.google.dev/docs)
- 📚 [Vision API Guide](https://ai.google.dev/tutorials/vision_quickstart)

---

**Desenvolvido com ❤️ para traders que buscam automação inteligente**

⭐ Se este projeto foi útil, deixe uma estrela no GitHub!
