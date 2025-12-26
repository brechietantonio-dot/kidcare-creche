
import React, { useState } from 'react';
import { Message } from '../types';

const Communication: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', senderId: 'edu1', senderName: 'Prof. Ana', text: 'Boa tarde! A Alice está dormindo no momento.', timestamp: '14:20', isMe: false },
    { id: '2', senderId: 'parent1', senderName: 'Você', text: 'Obrigado pelo aviso, Ana! Ela dormiu bem à noite?', timestamp: '14:22', isMe: true },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'parent1',
      senderName: 'Você',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setMessages([...messages, newMessage]);
    setInput('');
  };

  return (
    <div className="flex h-[calc(100vh-12rem)] bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Contact List */}
      <div className="w-80 border-r border-slate-200 hidden md:flex flex-col bg-slate-50/50">
        <div className="p-4 border-b border-slate-200 bg-white">
          <input 
            type="text" 
            placeholder="Buscar conversas..." 
            className="w-full bg-slate-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {[
            { name: 'Prof. Ana (Berçário II)', last: 'A Alice está dormindo...', time: '14:20', active: true, unread: 0 },
            { name: 'Grupo Maternal I', last: 'Lembrete do passeio amanhã', time: '10:05', active: false, unread: 3 },
            { name: 'Administração', last: 'Fatura de Julho disponível', time: 'Ontem', active: false, unread: 0 }
          ].map((chat, i) => (
            <div key={i} className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-white transition-colors ${chat.active ? 'bg-white border-r-4 border-r-indigo-500' : ''}`}>
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                {chat.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h5 className="font-bold text-sm text-slate-800 truncate">{chat.name}</h5>
                  <span className="text-[10px] text-slate-400 font-medium">{chat.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{chat.last}</p>
              </div>
              {chat.unread > 0 && (
                <div className="bg-indigo-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {chat.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="h-16 border-b border-slate-200 px-6 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">PA</div>
            <div>
              <h5 className="font-bold text-slate-800">Prof. Ana (Berçário II)</h5>
              <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Online
              </p>
            </div>
          </div>
          <div className="flex gap-4 text-slate-400">
            <button className="hover:text-indigo-600"><i className="fas fa-video"></i></button>
            <button className="hover:text-indigo-600"><i className="fas fa-phone"></i></button>
            <button className="hover:text-indigo-600"><i className="fas fa-info-circle"></i></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm ${
                msg.isMe 
                ? 'bg-indigo-600 text-white rounded-tr-none shadow-md' 
                : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm'
              }`}>
                {!msg.isMe && <p className="text-[10px] font-bold mb-1 text-indigo-500">{msg.senderName}</p>}
                <p>{msg.text}</p>
                <p className={`text-[10px] mt-2 ${msg.isMe ? 'text-indigo-200' : 'text-slate-400'}`}>{msg.timestamp}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <i className="fas fa-paperclip text-lg"></i>
            </button>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Digite sua mensagem..." 
              className="flex-1 bg-slate-100 border-none rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-indigo-500"
            />
            <button 
              onClick={sendMessage}
              className="p-3 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-all shadow-md active:scale-95"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Communication;
