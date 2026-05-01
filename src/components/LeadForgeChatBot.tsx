'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

interface ChatBotProps {
  sessionId?: string;
  industry?: string;
  primaryColor?: string;
  position?: 'bottom-right' | 'bottom-left';
}

export default function LeadForgeChatBot({
  sessionId: initialSessionId,
  industry,
  primaryColor = '#6366f1',
  position = 'bottom-right',
}: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => initialSessionId || `session-${Date.now()}`);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', phone: '', company: '' });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting = industry 
        ? `Hi there! 👋 Welcome to LeadForge AI. I see you're interested in ${industry} - great choice! How can I help you today?`
        : "Hi there! 👋 Welcome to LeadForge AI. I'm here to help businesses automate their sales and grow revenue. What brings you here today?";
      
      setMessages([{
        id: 'initial-greeting',
        role: 'assistant',
        content: greeting,
        timestamp: new Date(),
      }]);
    }
  }, [isOpen, messages.length, industry]);
  
  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;
    
    const userMessage = inputValue.trim();
    setInputValue('');
    
    // Add user message
    setMessages(prev => [...prev, {
      id: `user-${Date.now()}`,
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    }]);
    
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMessage,
          sessionId,
          context: { industry },
        }),
      });
      
      const data = await response.json();
      
      if (data.response) {
        setMessages(prev => [...prev, {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.response,
          timestamp: new Date(),
        }]);
        
        // Check if we should show booking option
        if (data.response.toLowerCase().includes('demo') || 
            data.response.toLowerCase().includes('schedule') ||
            data.response.toLowerCase().includes('book')) {
          setShowBooking(true);
        }
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: "Sorry, I'm having trouble connecting right now. Please try again or email us at hello@leadforge.ai",
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!bookingForm.name || !bookingForm.email) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...bookingForm,
          industry,
        }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setMessages(prev => [...prev, {
          id: `booking-${Date.now()}`,
          role: 'assistant',
          content: `🎉 Your demo is booked! Check your email for confirmation. Here's your booking link: ${data.bookingUrl}`,
          timestamp: new Date(),
        }]);
        setShowBooking(false);
        setBookingForm({ name: '', email: '', phone: '', company: '' });
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        id: `booking-error-${Date.now()}`,
        role: 'assistant',
        content: "I couldn't complete the booking. Please try again or email us directly at hello@leadforge.ai",
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const quickReplies = [
    'Tell me about pricing',
    'Book a demo',
    'How does it work?',
  ];
  
  return (
    <>
      {/* Chat button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 ${isOpen ? 'rotate-45' : ''}`}
        style={{ 
          backgroundColor: primaryColor,
          bottom: '24px',
          [position]: '24px',
        }}
      >
        {isOpen ? (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>
      
      {/* Chat window */}
      {isOpen && (
        <div 
          className={`fixed z-40 flex flex-col bg-zinc-900 rounded-2xl shadow-2xl overflow-hidden border border-zinc-700 ${position === 'bottom-right' ? 'right-24' : 'left-24'} bottom-24 w-96 max-w-[calc(100vw-48px)]`}
          style={{ height: '600px', maxHeight: 'calc(100vh - 150px)' }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 p-4 bg-zinc-800 border-b border-zinc-700">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: primaryColor }}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-white">LeadForge AI</h3>
              <p className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                Online now
              </p>
            </div>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-br-md' 
                      : 'bg-zinc-800 text-zinc-100 rounded-bl-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  <p className={`text-xs mt-1 ${msg.role === 'user' ? 'text-indigo-200' : 'text-zinc-500'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-800 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Booking form */}
          {showBooking && (
            <div className="p-4 bg-zinc-800 border-t border-zinc-700">
              <p className="text-sm text-zinc-400 mb-3">📅 Book your personalized demo:</p>
              <form onSubmit={handleBookingSubmit} className="space-y-2">
                <input
                  type="text"
                  placeholder="Your name"
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-700 text-white rounded-lg text-sm placeholder-zinc-400 border border-zinc-600 focus:border-indigo-500 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={bookingForm.email}
                  onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-700 text-white rounded-lg text-sm placeholder-zinc-400 border border-zinc-600 focus:border-indigo-500 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  {isLoading ? 'Booking...' : 'Book Demo'}
                </button>
              </form>
            </div>
          )}
          
          {/* Quick replies */}
          {!showBooking && (
            <div className="px-4 pb-2 flex gap-2 flex-wrap">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => {
                    setInputValue(reply);
                    handleSend();
                  }}
                  className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-full border border-zinc-700 transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}
          
          {/* Input */}
          <div className="p-4 bg-zinc-800 border-t border-zinc-700">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                className="flex-1 px-4 py-3 bg-zinc-700 text-white rounded-xl text-sm placeholder-zinc-400 border border-zinc-600 focus:border-indigo-500 focus:outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim() || isLoading}
                className="px-4 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white rounded-xl transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}