import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Paperclip, Mic, Loader2 } from 'lucide-react';
import MessageBubble from './MessageBubble';
import { sendMessageToAgent, formatAgentResponse } from '../../services/agentService';
import { getStoredToken } from '../../services/authService';
import './ChatInterface.css';

const initialMessages = [
  {
    id: 1,
    type: 'ai',
    content: "Hello! I'm your AI assistant connected to n8n. I can help you manage your Gmail, Calendar, and Google Keep. Make sure to connect your services in the Configurations page first!\n\nHow can I assist you today?",
    timestamp: new Date()
  }
];

function ChatInterface() {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Check if any service is connected
  useEffect(() => {
    const gmailToken = getStoredToken('gmail');
    const calendarToken = getStoredToken('calendar');
    const keepToken = getStoredToken('keep');
    setIsConnected(!!(gmailToken || calendarToken || keepToken));
  }, []);

  // Get all stored tokens
  const getTokens = () => {
    const gmailToken = getStoredToken('gmail');
    const calendarToken = getStoredToken('calendar');
    const keepToken = getStoredToken('keep');
    
    return {
      gmail: gmailToken?.accessToken || '',
      calendar: calendarToken?.accessToken || '',
      keep: keepToken?.accessToken || ''
    };
  };

  // Get user context
  const getContext = () => {
    const gmailToken = getStoredToken('gmail');
    return {
      userEmail: gmailToken?.email || '',
      authenticated: isConnected,
      current_screen: 'chat'
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMessage = inputValue.trim();
    
    // Add user message
    const newMessage = {
      id: Date.now(),
      type: 'user',
      content: userMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Send to n8n agent
      const tokens = getTokens();
      const context = getContext();
      const response = await sendMessageToAgent(userMessage, tokens, context);
      
      // Format and display response
      const formattedResponse = formatAgentResponse(response);
      
      const aiResponse = {
        id: Date.now() + 1,
        type: 'ai',
        content: formattedResponse,
        timestamp: new Date(),
        rawData: response.data // Store raw data for debugging
      };
      
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      // Handle error
      const errorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: `Sorry, I encountered an error while processing your request: ${error.message}\n\nPlease try again or check your service connections.`,
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chat-interface">
      {/* Chat Header */}
      <div className="chat-header glass">
        <div className="chat-header-info">
          <div className="chat-avatar">
            <Sparkles size={20} />
          </div>
          <div>
            <h2>AI Assistant</h2>
            <span className={`status-indicator ${isConnected ? 'status-online' : 'status-offline'}`}>
              <span className="status-dot"></span>
              {isConnected ? 'Connected to Services' : 'No Services Connected'}
            </span>
          </div>
        </div>
        {!isConnected && (
          <a href="/configurations" className="connect-prompt">
            Connect Services →
          </a>
        )}
      </div>

      {/* Messages Container */}
      <div className="chat-messages">
        <div className="messages-wrapper">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {isTyping && (
            <div className="typing-indicator">
              <div className="typing-avatar">
                <Sparkles size={16} />
              </div>
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="chat-input-container">
        <form onSubmit={handleSubmit} className="chat-input-form glass">
          <button type="button" className="input-action-btn">
            <Paperclip size={20} />
          </button>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={isConnected ? "Ask me about your emails, calendar, or notes..." : "Connect services to start chatting..."}
            className="chat-input"
            disabled={isTyping}
          />
          <button type="button" className="input-action-btn">
            <Mic size={20} />
          </button>
          <button 
            type="submit" 
            className="send-btn"
            disabled={!inputValue.trim() || isTyping}
          >
            {isTyping ? <Loader2 size={20} className="spin" /> : <Send size={20} />}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatInterface;
