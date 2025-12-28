import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { automationService } from '@/services/automation.service';
import type { AnalysisResult } from '@/services/gemini.service';
import { formatTime } from '@/lib/utils';
import { Activity, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function LiveAnalysis() {
  const [lastAnalysis, setLastAnalysis] = useState<AnalysisResult | null>(null);
  const [nextAnalysisCountdown, setNextAnalysisCountdown] = useState<number>(0);

  useEffect(() => {
    // Atualiza análise atual
    const interval = setInterval(() => {
      const analysis = automationService.getLastAnalysis();
      setLastAnalysis(analysis);

      // Calcula countdown para próxima análise
      if (automationService.isRunning()) {
        const config = automationService.getConfig();
        const currentSecond = new Date().getSeconds();
        const targetSecond = config.targetSecond;
        
        let secondsUntil = targetSecond - currentSecond;
        if (secondsUntil < 0) {
          secondsUntil += 60;
        }
        
        setNextAnalysisCountdown(secondsUntil);
      } else {
        setNextAnalysisCountdown(0);
      }
    }, 1000);

    // Escuta novas análises
    automationService.onAnalysis((result) => {
      setLastAnalysis(result);
    });

    return () => clearInterval(interval);
  }, []);

  const getSignalIcon = (signal: string) => {
    switch (signal) {
      case 'COMPRA':
        return <TrendingUp className="w-12 h-12 text-green-600" />;
      case 'VENDA':
        return <TrendingDown className="w-12 h-12 text-red-600" />;
      default:
        return <Minus className="w-12 h-12 text-gray-600" />;
    }
  };

  const getSignalGradient = (signal: string) => {
    switch (signal) {
      case 'COMPRA':
        return 'from-green-500 to-green-700';
      case 'VENDA':
        return 'from-red-500 to-red-700';
      default:
        return 'from-gray-500 to-gray-700';
    }
  };

  if (!lastAnalysis) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-6 h-6" />
            Análise ao Vivo
          </CardTitle>
          <CardDescription>Aguardando primeira análise...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Activity className="w-16 h-16 mx-auto text-muted-foreground animate-pulse" />
            <p className="mt-4 text-muted-foreground">
              Inicie o robô para começar a análise
            </p>
            {nextAnalysisCountdown > 0 && (
              <p className="mt-2 text-2xl font-bold text-primary">
                Próxima análise em {nextAnalysisCountdown}s
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-6 h-6" />
          Análise ao Vivo
        </CardTitle>
        <CardDescription>
          Última atualização: {formatTime(lastAnalysis.timestamp)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className={`relative rounded-2xl bg-gradient-to-br ${getSignalGradient(lastAnalysis.signal)} p-8 text-white shadow-2xl`}>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              {getSignalIcon(lastAnalysis.signal)}
              <div>
                <p className="text-sm opacity-80">SINAL DETECTADO</p>
                <p className="text-4xl font-bold">{lastAnalysis.signal}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-80">CONFIANÇA</p>
              <p className="text-5xl font-bold">{Math.round(lastAnalysis.confidence)}%</p>
            </div>
          </div>

          {/* Ativo */}
          <div className="mb-4">
            <p className="text-sm opacity-80">ATIVO</p>
            <p className="text-2xl font-bold">{lastAnalysis.asset}</p>
          </div>

          {/* Padrão de Vela */}
          <div className="mb-4">
            <p className="text-sm opacity-80">PADRÃO IDENTIFICADO</p>
            <p className="text-lg font-semibold">{lastAnalysis.candlePattern}</p>
          </div>

          {/* Raciocínio */}
          <div className="bg-black/20 rounded-lg p-4">
            <p className="text-sm opacity-80 mb-2">ANÁLISE TÉCNICA</p>
            <p className="text-base leading-relaxed">{lastAnalysis.reasoning}</p>
          </div>

          {/* Countdown */}
          {nextAnalysisCountdown > 0 && (
            <div className="mt-6 text-center">
              <p className="text-sm opacity-80">PRÓXIMA ANÁLISE EM</p>
              <p className="text-3xl font-bold">{nextAnalysisCountdown}s</p>
            </div>
          )}
        </div>

        {/* Alerta de Alta Confiança */}
        {lastAnalysis.confidence >= 80 && (
          <div className="mt-4 p-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg">
            <p className="text-yellow-800 font-bold text-center">
              ⚠️ SINAL DE ALTA CONFIANÇA - Oportunidade forte detectada!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
