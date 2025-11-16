
import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, Message } from '../../types';

interface ChatProps {
  trip: Trip;
}

const Chat: React.FC<ChatProps> = ({ trip }) => {
  const { currentUser, setTrips } = useAppContext();
  const [message, setMessage] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [trip.chat]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !currentUser) return;
    
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      text: message,
      timestamp: Date.now(),
    };
    
    setTrips(prev => prev.map(t => 
      t.id === trip.id 
        ? { ...t, chat: [...t.chat, newMessage] } 
        : t
    ));
    setMessage('');
  };

  return (
    <div className="bg-casanare-dark text-white p-4 rounded-lg shadow-md">
      <h3 className="font-bold mb-2">Chat Interno</h3>
      <div className="h-48 overflow-y-auto bg-gray-800 p-2 rounded-md border border-gray-700 flex flex-col space-y-2">
        {trip.chat.map(msg => (
          <div key={msg.id} className={`flex ${msg.senderId === currentUser?.id ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-3 py-2 rounded-lg ${msg.senderId === currentUser?.id ? 'bg-casanare-green text-white' : 'bg-gray-600 text-white'}`}>
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={handleSendMessage} className="mt-2 flex space-x-2">
        <input 
          type="text" 
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="flex-grow px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white placeholder-gray-400"
        />
        <button type="submit" className="bg-casanare-green text-white px-4 py-2 rounded-md hover:bg-green-700">
          Enviar
        </button>
      </form>
    </div>
  );
};

export default Chat;