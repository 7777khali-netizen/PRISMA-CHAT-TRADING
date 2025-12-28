import { AnalysisResult } from './gemini.service';

class SpeechService {
  private synth: SpeechSynthesis;
  private voice: SpeechSynthesisVoice | null = null;
  private enabled: boolean = true;
  private volume: number = 1.0;
  private rate: number = 1.1; // Velocidade ligeiramente aumentada para urgência

  constructor() {
    this.synth = window.speechSynthesis;
    this.loadVoices();
  }

  private loadVoices() {
    // Aguarda vozes serem carregadas
    const setVoice = () => {
      const voices = this.synth.getVoices();
      
      // Prioriza vozes em português brasileiro
      this.voice = voices.find(v => v.lang === 'pt-BR') || 
                   voices.find(v => v.lang.startsWith('pt')) ||
                   voices[0];
      
      console.log('🔊 Voz selecionada:', this.voice?.name);
    };

    setVoice();
    this.synth.onvoiceschanged = setVoice;
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  setRate(rate: number) {
    this.rate = Math.max(0.5, Math.min(2, rate));
  }

  // Limpa fila de áudio - CRÍTICO para trading M1
  clearQueue() {
    this.synth.cancel();
  }

  // Fala a análise de forma direta e objetiva
  speak(analysis: AnalysisResult) {
    if (!this.enabled) return;

    // Limpa qualquer fala anterior (no M1, apenas a análise mais recente importa)
    this.clearQueue();

    // Formato direto: "SINAL: COMPRA no EURUSD. Confiança: 92%"
    const message = this.formatMessage(analysis);

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.voice = this.voice;
    utterance.volume = this.volume;
    utterance.rate = this.rate;
    utterance.pitch = 1.0;
    utterance.lang = 'pt-BR';

    // Eventos para debug
    utterance.onstart = () => {
      console.log('🔊 Falando:', message);
    };

    utterance.onerror = (error) => {
      console.error('❌ Erro na síntese de voz:', error);
    };

    this.synth.speak(utterance);
  }

  private formatMessage(analysis: AnalysisResult): string {
    const signalMap = {
      'COMPRA': 'Sinal de COMPRA',
      'VENDA': 'Sinal de VENDA',
      'NEUTRO': 'Mercado neutro'
    };

    const signal = signalMap[analysis.signal];
    const confidence = Math.round(analysis.confidence);
    const asset = analysis.asset === 'DESCONHECIDO' ? '' : ` em ${analysis.asset}`;

    // Adiciona contexto se confiança for alta
    if (confidence >= 80) {
      return `${signal}${asset}. Confiança alta: ${confidence} porcento. ${analysis.candlePattern}`;
    } else if (confidence >= 60) {
      return `${signal}${asset}. Confiança moderada: ${confidence} porcento.`;
    } else {
      return `${signal}${asset}. Confiança baixa: ${confidence} porcento. Cuidado.`;
    }
  }

  // Mensagens rápidas do sistema
  speakQuick(message: string) {
    if (!this.enabled) return;
    
    this.clearQueue();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.voice = this.voice;
    utterance.volume = this.volume;
    utterance.rate = this.rate * 1.2; // Mais rápido para mensagens de sistema
    utterance.lang = 'pt-BR';
    
    this.synth.speak(utterance);
  }

  // Alerta sonoro para sinais fortes
  playAlert() {
    if (!this.enabled) return;
    
    // Cria um bip curto usando oscilador
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800; // Frequência do bip
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(this.volume * 0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  }
}

export const speechService = new SpeechService();
