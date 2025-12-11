import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader2, Info, CreditCard, Layers } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIChatModal: React.FC<AIChatModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello. I am the Blueoaks AI Architect. How can I assist with your vision today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    // If using override (buttons), clear input just in case
    if (!textOverride) setInput('');
    
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setIsLoading(true);

    try {
      const reply = await sendMessageToGemini(textToSend);
      setMessages(prev => [...prev, { role: 'model', text: reply }]);
    } catch (error) {
       console.error(error);
       setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I'm having trouble connecting right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-white rounded-[24px] shadow-2xl overflow-hidden flex flex-col h-[80vh] max-h-[800px] animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white/50 backdrop-blur-md">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-tr from-blue-500 to-purple-500 p-1.5 rounded-lg text-white">
              <Sparkles size={16} />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900">Blueoaks AI</h3>
              <p className="text-xs text-neutral-500">Powered by Gemini 2.5</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-100 transition-colors text-neutral-500">
            <X size={20} />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white border border-gray-200 text-neutral-700 shadow-sm rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-2">
                <Loader2 className="animate-spin text-blue-600" size={16} />
                <span className="text-xs text-neutral-500">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions & Input */}
        <div className="p-4 bg-white border-t border-gray-100">
          
          {/* Suggestion Chips */}
          <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar mb-1">
             <button 
                onClick={() => handleSend("Tell me about Blueoaks and your team.")}
                className="flex items-center space-x-1.5 whitespace-nowrap bg-neutral-100 hover:bg-blue-50 hover:text-blue-600 text-neutral-600 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border border-transparent hover:border-blue-100"
             >
                <Info size={12} />
                <span>About Us</span>
             </button>
             <button 
                onClick={() => handleSend("What specific services do you offer?")}
                className="flex items-center space-x-1.5 whitespace-nowrap bg-neutral-100 hover:bg-blue-50 hover:text-blue-600 text-neutral-600 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border border-transparent hover:border-blue-100"
             >
                <Layers size={12} />
                <span>Services</span>
             </button>
             <button 
                onClick={() => handleSend("Can you explain your pricing structure?")}
                className="flex items-center space-x-1.5 whitespace-nowrap bg-neutral-100 hover:bg-blue-50 hover:text-blue-600 text-neutral-600 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border border-transparent hover:border-blue-100"
             >
                <CreditCard size={12} />
                <span>Pricing</span>
             </button>
          </div>

          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything..."
              className="w-full pl-4 pr-12 py-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all outline-none text-neutral-900 placeholder-neutral-400"
            />
            <button 
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black text-white rounded-lg hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChatModal;