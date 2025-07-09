import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PolygonCard, HexagonIcon } from './polygon-card';
import { useWebSocket } from '@/hooks/use-websocket';
import { useQuery } from '@tanstack/react-query';
import { Bot, User, Send } from 'lucide-react';
import type { ChatMessage } from '@shared/schema';

interface ChatAssistantProps {
  workflowId: number;
}

export function ChatAssistant({ workflowId }: ChatAssistantProps) {
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { isConnected, lastMessage, sendMessage } = useWebSocket('/ws');

  // Fetch existing chat messages
  const { data: existingMessages } = useQuery({
    queryKey: [`/api/workflows/${workflowId}/chat`],
    enabled: !!workflowId,
  });

  useEffect(() => {
    if (existingMessages) {
      setMessages(existingMessages);
    }
  }, [existingMessages]);

  useEffect(() => {
    if (lastMessage?.type === 'chat_response') {
      setMessages(prev => [...prev, lastMessage.message]);
    }
  }, [lastMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !isConnected) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      workflowId,
      role: 'user',
      content: inputMessage.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    
    sendMessage({
      type: 'chat_message',
      workflowId,
      content: inputMessage.trim(),
    });

    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <PolygonCard className="h-full flex flex-col glass-panel">
      <div className="flex items-center space-x-4 mb-6">
        <HexagonIcon className="w-10 h-10" color="chrome" glow>
          <Bot className="text-white text-lg" />
        </HexagonIcon>
        <h3 className="text-2xl font-semibold chrome-text">AI Assistant</h3>
        <div className={`w-4 h-4 rounded-full ${isConnected ? 'bg-green-400 animate-pulse shadow-lg' : 'bg-red-400'}`} />
      </div>
      
      <ScrollArea className="flex-1 bg-gray-800/50 rounded-xl p-4 mb-6 h-80 backdrop-blur-sm border border-gray-600">
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-gray-400 py-12">
              <Bot className="w-16 h-16 mx-auto mb-6 opacity-50" />
              <p className="text-lg">Start a conversation about your workflow configuration.</p>
              <p className="text-sm text-gray-500 mt-2">I can help with node setup, API configurations, and troubleshooting.</p>
            </div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className={`flex items-start space-x-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                {message.role === 'assistant' && (
                  <HexagonIcon className="w-8 h-8 flex-shrink-0" color="blue">
                    <Bot className="text-white text-sm" />
                  </HexagonIcon>
                )}
                <div className={`polygon-clip p-4 max-w-xs shadow-lg ${
                  message.role === 'user' 
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' 
                    : 'bg-gray-700/80 text-gray-100 backdrop-blur-sm'
                }`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <HexagonIcon className="w-8 h-8 flex-shrink-0" color="purple">
                    <User className="text-white text-sm" />
                  </HexagonIcon>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      
      <div className="flex space-x-3">
        <Input
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about configuration..."
          className="flex-1 bg-gray-800/50 text-gray-100 border-2 border-gray-600 placeholder-gray-400 focus:border-blue-500 rounded-xl backdrop-blur-sm"
        />
        <Button 
          onClick={handleSendMessage}
          disabled={!inputMessage.trim() || !isConnected}
          className="chrome-button px-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg"
        >
          <Send className="w-5 h-5" />
        </Button>
      </div>
    </PolygonCard>
  );
}
