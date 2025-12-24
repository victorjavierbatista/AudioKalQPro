
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import TopBar from '../components/TopBar.tsx';
import { ChatMessage } from '../types.ts';

interface ChatViewProps {
  onBack: () => void;
}

const ChatView: React.FC<ChatViewProps> = ({ onBack }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '¡Hola! Soy tu asistente de Audio Pro. ¿En qué puedo ayudarte hoy con tu sistema de sonido?', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error('API Key no configurada');
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages, userMsg].map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: 'Eres un experto senior en ingeniería de audio y car audio. Respondes de forma técnica pero accesible. Ayudas a los usuarios a diseñar cajas acústicas, ajustar amplificadores, entender la ley de Ohm y solucionar ruidos de motor. Mantén tus respuestas concisas y usa un tono profesional y servicial.',
        }
      });

      const modelText = response.text || 'Lo siento, no pude procesar tu solicitud.';
      setMessages(prev => [...prev, { role: 'model', text: modelText, timestamp: Date.now() }]);
    } catch (error) {
      console.error(error);
      const errorMsg = error instanceof Error && error.message.includes('API Key') 
        ? 'La función de IA requiere una clave de API configurada.' 
        : 'Error de conexión. Por favor intenta de nuevo.';
      setMessages(prev => [...prev, { role: 'model', text: errorMsg, timestamp: Date.now() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background-dark">
      <TopBar title="Asistente de Audio IA" onBack={onBack} />
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-tr-none' 
                : 'bg-surface-dark text-slate-200 border border-gray-800 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-surface-dark border border-gray-800 rounded-2xl rounded-tl-none px-4 py-3 flex gap-1">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-[88px] left-0 right-0 p-4 bg-background-dark/80 backdrop-blur-md max-w-lg mx-auto">
        <div className="flex gap-2">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escribe tu duda técnica..."
            className="flex-1 bg-surface-darker border border-gray-700 rounded-full px-5 h-12 text-white text-sm focus:ring-2 focus:ring-primary outline-none"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="size-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform disabled:opacity-50"
          >
            <span className="material-symbols-outlined">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
