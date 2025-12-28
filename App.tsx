import React from 'react';
import { ControlPanel } from './components/ControlPanel';
import { LiveAnalysis } from './components/LiveAnalysis';
import { AnalysisHistory } from './components/AnalysisHistory';
import { Bot, Github, Info } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl shadow-lg">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Prisma AI Trading Assistant
                </h1>
                <p className="text-purple-200">
                  Robô de análise Price Action com Visão Computacional e Gemini AI
                </p>
              </div>
            </div>
            <a
              href="https://github.com/iaprisma3052/prisma-ai-assistant"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-white"
            >
              <Github className="w-5 h-5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Info Banner */}
        <div className="mb-8 p-6 bg-blue-500/10 border border-blue-500/30 rounded-xl backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
            <div className="text-white">
              <h3 className="font-bold text-lg mb-2">Como Usar:</h3>
              <ol className="space-y-2 text-sm text-blue-100">
                <li>1. <strong>Configure a API Key do Gemini</strong> - Obtenha em <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline">Google AI Studio</a></li>
                <li>2. <strong>Inicie a Captura de Tela</strong> - Selecione a aba da sua corretora (MT4/MT5/TradingView)</li>
                <li>3. <strong>Configure o Ativo</strong> - Digite o par (ex: EURUSD, GBPUSD)</li>
                <li>4. <strong>Inicie o Robô</strong> - Ele analisará automaticamente no segundo 57 da vela M1</li>
                <li>5. <strong>Aguarde os Sinais</strong> - O robô falará os sinais encontrados com confiança e raciocínio</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coluna 1: Painel de Controle */}
          <div className="lg:col-span-1">
            <ControlPanel />
          </div>

          {/* Coluna 2-3: Análises */}
          <div className="lg:col-span-2 space-y-6">
            <LiveAnalysis />
            <AnalysisHistory />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-lg mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-white/60 text-sm">
            <p>
              Desenvolvido com ❤️ usando{' '}
              <span className="text-purple-400">React</span>,{' '}
              <span className="text-purple-400">TypeScript</span>,{' '}
              <span className="text-purple-400">Gemini AI</span> e{' '}
              <span className="text-purple-400">Tailwind CSS</span>
            </p>
            <p className="mt-2 text-xs">
              ⚠️ Este sistema é para fins educacionais. Trading envolve riscos. 
              Use com responsabilidade e nunca opere com dinheiro que não pode perder.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
