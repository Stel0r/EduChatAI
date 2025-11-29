import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import type { Subject, ChatMessage } from '../types';
import ChatService from '@/services/ChatService';
import ReactMarkdown from 'react-markdown';

interface TextChatProps {
  subject: Subject;
  onSwitchMode: () => void;
}

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.role === 'user';
  return (
    <div className={`flex items-start gap-3 my-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`rounded-2xl p-4 max-w-md md:max-w-lg lg:max-w-xl ${isUser ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
        <p className="whitespace-pre-wrap"><ReactMarkdown
              components={{
                pre: ({node, ...props}) => <pre className="overflow-x-auto bg-gray-900/50 p-3 my-2 rounded-md" {...props} />,
                code({ node, className, children, ...props }) {
                  // Code blocks will have a language class eg language-python
                  const isBlock = className && className.startsWith('language-');
                  if (isBlock) {
                    return <code className={className} {...props}>{children}</code>;
                  }
                  // Inline code
                  return <code className="bg-black/20 rounded px-1.5 py-1 font-mono text-sm" {...props}>{children}</code>;
                }
              }}
            >
                {message.content}
            </ReactMarkdown></p>
      </div>
    </div>
  );
};

const TextChat: React.FC<TextChatProps> = ({ subject, onSwitchMode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState<Chat | null>(null);
  const [showTopics, setShowTopics] = useState(true);
  const chatService = new ChatService();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = () => {
      try {
        setIsLoading(true);
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const newChat = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: subject.systemPrompt,
          },
        });
        setChat(newChat);
        if(subject.name == 'General'){
          setMessages(([{ role: 'model', content: `¡Hola! Soy tu tutor IA. ¿Sobre qué te gustaría aprender hoy?` }]));
        }else{
          setMessages([{ role: 'model', content: `¡Hola! Soy tu tutor IA. ¿Que tema de ${subject.name} te gustaría aprender hoy?` }]);
        }
        setShowTopics(true);
      } catch (error) {
        console.error("Error initializing chat:", error);
        setMessages([{ role: 'model', content: "Lo siento, no pude conectarme al servicio de IA. Por favor, revisa tu clave de API e inténtalo de nuevo." }]);
      } finally {
        setIsLoading(false);
      }
    };
    initChat();
  }, [subject]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, showTopics]);

  const sendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading || !chat) return;

    setShowTopics(false);
    const userMessage: ChatMessage = { role: 'user', content: messageText };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const modelMessage: ChatMessage = { role: 'model', content: '' };
      setMessages(prev => [...prev, modelMessage]);
      const res = await chatService.sendMessage(messages.concat(userMessage));
      if (!res.body) {
        throw new Error('ReadableStream not found in response');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        // Ollama streams JSON objects per line, so we need to parse each line
          try {
              console.log(chunk)
              accumulatedText += chunk;
              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: 'model', content: accumulatedText };
                return updated;
              });
          } catch (e) {
            console.error('Error parsing JSON chunk:', e);
          }
      }
      
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: ChatMessage = { role: 'model', content: "¡Ups! Algo salió mal. Por favor, inténtalo de nuevo." };
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = errorMessage;
        return updated;
      })
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, chat]);

  const handleSend = () => {
    sendMessage(input);
  };
  
  const handleTopicClick = (topic: string) => {
    sendMessage(topic);
  };

  return (
    <div className="w-full max-w-4xl h-full bg-gray-800 rounded-2xl shadow-2xl flex flex-col">
      <header className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
        <h2 className="text-xl font-bold">Tutor de {subject.name}</h2>
      </header>
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {messages.map((msg, index) => <ChatBubble key={index} message={msg} />)}
        
        {isLoading && messages[messages.length-1]?.role === 'user' && <div className="flex justify-start"><div className="bg-gray-700 p-4 rounded-2xl rounded-bl-none">Pensando...</div></div>}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-gray-700 flex-shrink-0">
        <div className="flex items-center bg-gray-700 rounded-lg">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pregúntame lo que sea..."
            className="flex-1 bg-transparent p-4 text-gray-200 focus:outline-none"
            disabled={isLoading}
          />
          <button onClick={handleSend} disabled={isLoading || !input.trim()} className="m-2 bg-blue-600 text-white p-2 rounded-full disabled:bg-gray-500 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
          </button>
        </div>
        
        {showTopics && (
            <div className="mt-4 transition-opacity duration-500 ease-in-out opacity-100">
                <p className="text-sm text-gray-400 mb-3 ml-1">O, elige un tema para empezar:</p>
                <div className="flex flex-wrap gap-2">
                    {subject.topics.map(topic => (
                        <button 
                            key={topic} 
                            onClick={() => handleTopicClick(topic)}
                            className="bg-gray-700 hover:bg-gray-600 text-gray-200 text-sm font-medium py-1.5 px-3 rounded-full transition-colors duration-200"
                        >
                            {topic}
                        </button>
                    ))}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default TextChat;