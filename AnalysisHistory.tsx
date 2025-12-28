import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { automationService } from '@/services/automation.service';
import type { AnalysisResult } from '@/services/gemini.service';
import { formatTime, formatDate } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus, Trash2, BarChart3 } from 'lucide-react';

export function AnalysisHistory() {
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    buy: 0,
    sell: 0,
    neutral: 0,
    avgConfidence: 0,
    highConfidenceSignals: 0,
  });

  useEffect(() => {
    // Atualiza histórico a cada segundo
    const interval = setInterval(() => {
      setHistory(automationService.getHistory());
      setStats(automationService.getStats());
    }, 1000);

    // Escuta novas análises
    automationService.onAnalysis((result) => {
      setHistory(automationService.getHistory());
      setStats(automationService.getStats());
    });

    return () => clearInterval(interval);
  }, []);

  const handleClearHistory = () => {
    automationService.clearHistory();
    setHistory([]);
    setStats({
      total: 0,
      buy: 0,
      sell: 0,
      neutral: 0,
      avgConfidence: 0,
      highConfidenceSignals: 0,
    });
  };

  const getSignalIcon = (signal: string) => {
    switch (signal) {
      case 'COMPRA':
        return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'VENDA':
        return <TrendingDown className="w-5 h-5 text-red-600" />;
      default:
        return <Minus className="w-5 h-5 text-gray-600" />;
    }
  };

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case 'COMPRA':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'VENDA':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600 font-bold';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-4">
      {/* Estatísticas */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-6 h-6" />
                Estatísticas
              </CardTitle>
              <CardDescription>Performance do robô em tempo real</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearHistory}
              disabled={history.length === 0}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Limpar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{stats.buy}</p>
              <p className="text-xs text-muted-foreground">Compras</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">{stats.sell}</p>
              <p className="text-xs text-muted-foreground">Vendas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-600">{stats.neutral}</p>
              <p className="text-xs text-muted-foreground">Neutros</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.avgConfidence}%</p>
              <p className="text-xs text-muted-foreground">Confiança Média</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{stats.highConfidenceSignals}</p>
              <p className="text-xs text-muted-foreground">Alta Confiança</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Histórico */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Análises</CardTitle>
          <CardDescription>
            Últimas {history.length} análises realizadas pelo robô
          </CardDescription>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>Nenhuma análise realizada ainda</p>
              <p className="text-sm mt-2">Inicie o robô para começar a analisar</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {history.map((analysis, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 ${getSignalColor(analysis.signal)} transition-all hover:shadow-md`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {getSignalIcon(analysis.signal)}
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-lg">{analysis.signal}</p>
                          <span className="text-sm font-medium px-2 py-1 rounded bg-white">
                            {analysis.asset}
                          </span>
                        </div>
                        <p className="text-sm mt-1">{analysis.candlePattern}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${getConfidenceColor(analysis.confidence)}`}>
                        {Math.round(analysis.confidence)}%
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatTime(analysis.timestamp)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-current/20">
                    <p className="text-sm opacity-90">{analysis.reasoning}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
