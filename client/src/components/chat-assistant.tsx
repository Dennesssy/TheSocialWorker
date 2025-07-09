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
    <PolygonCard className="h-full flex flex-col">
      <div className="flex items-center space-x-3 mb-6">
        <HexagonIcon className="w-8 h-8" color="teal">
          <Bot className="text-white text-sm" />
        </HexagonIcon>
        <h3 className="text-xl font-semibold metal-text">AI Assistant</h3>
        <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
      </div>
      
      <ScrollArea className="flex-1 bg-metal-800 rounded-lg p-4 mb-4 h-80">
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-metal-400 py-8">
              <Bot className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Start a conversation about your workflow configuration.</p>
            </div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className={`flex items-start space-x-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                {message.role === 'assistant' && (
                  <HexagonIcon className="w-6 h-6 flex-shrink-0" color="teal">
                    <Bot className="text-white text-xs" />
                  </HexagonIcon>
                )}
                <div className={`polygon-clip p-3 max-w-xs ${
                  message.role === 'user' 
                    ? 'bg-teal-metal text-white' 
                    : 'bg-metal-700 text-metal-100'
                }`}>
                  <p className="text-sm">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <HexagonIcon className="w-6 h-6 flex-shrink-0" color="purple">
                    <User className="text-white text-xs" />
                  </HexagonIcon>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      
      <div className="flex space-x-2">
        <Input
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about configuration..."
          className="flex-1 bg-metal-700 text-metal-100 border-metal-600 placeholder-metal-400 focus:border-teal-500"
        />
        <Button 
          onClick={handleSendMessage}
          disabled={!inputMessage.trim() || !isConnected}
          className="bg-teal-metal text-white hover:bg-teal-600"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </PolygonCard>
  );
}
