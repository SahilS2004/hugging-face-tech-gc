import { Sparkles, User } from 'lucide-react';
import './MessageBubble.css';

function MessageBubble({ message }) {
  const isAI = message.type === 'ai';
  
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`message-bubble ${isAI ? 'ai' : 'user'} slide-up`}>
      {isAI && (
        <div className="message-avatar ai-avatar">
          <Sparkles size={16} />
        </div>
      )}
      <div className="message-content">
        <div className="message-text">
          {message.content.split('\n').map((line, i) => (
            <span key={i}>
              {line}
              {i < message.content.split('\n').length - 1 && <br />}
            </span>
          ))}
        </div>
        <span className="message-time">{formatTime(message.timestamp)}</span>
      </div>
      {!isAI && (
        <div className="message-avatar user-avatar">
          <User size={16} />
        </div>
      )}
    </div>
  );
}

export default MessageBubble;
