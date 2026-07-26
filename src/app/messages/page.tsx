'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Send, 
  Paperclip, 
  Phone, 
  Video, 
  ShieldCheck
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { MOCK_CHAT_THREADS } from '@/data/mockData';

export default function MessagesPage() {
  const { showToast, chatMessages, sendMessage, user } = useApp();
  const [activeThreadId, setActiveThreadId] = useState('chat-1');
  const [inputText, setInputText] = useState('');

  const activeThread = MOCK_CHAT_THREADS.find(t => t.id === activeThreadId) || MOCK_CHAT_THREADS[0];
  const messages = chatMessages[activeThreadId] || [];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: user.id,
      senderName: user.name,
      senderAvatar: user.avatar,
      senderRole: 'buyer' as const,
      text: inputText,
      timestamp: 'Just now'
    };

    sendMessage(activeThreadId, newMsg);
    setInputText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      
      <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden grid grid-cols-1 lg:grid-cols-3 h-[75vh]">
        
        {/* Left Inbox List */}
        <div className="border-r border-slate-200 dark:border-slate-800 flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50">
          
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="font-extrabold text-xl text-slate-900 dark:text-white">Messages & Inquiries</h2>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-9 pr-3 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {MOCK_CHAT_THREADS.map((thread) => (
              <button
                key={thread.id}
                onClick={() => setActiveThreadId(thread.id)}
                className={`w-full p-4 flex items-start gap-3 text-left transition-colors ${
                  activeThreadId === thread.id
                    ? 'bg-blue-50 dark:bg-blue-950/50 border-l-4 border-blue-600'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <img
                  src={thread.participantAvatar}
                  alt=""
                  className="w-11 h-11 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">{thread.participantName}</h4>
                    <span className="text-[10px] text-slate-400 shrink-0">{thread.lastMessageTime}</span>
                  </div>
                  <p className="text-[11px] text-blue-600 font-semibold truncate mt-0.5">{thread.propertyTitle}</p>
                  <p className="text-xs text-slate-500 truncate mt-1">{thread.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>

        </div>

        {/* Right Active Chat Window */}
        <div className="lg:col-span-2 flex flex-col h-full bg-white dark:bg-slate-900">
          
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={activeThread.participantAvatar}
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  {activeThread.participantName}
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                </h3>
                <p className="text-[11px] text-slate-500">{activeThread.participantRole} • Online</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => showToast('Starting audio call... 📞')} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
                <Phone className="w-4 h-4" />
              </button>
              <button onClick={() => showToast('Starting 3D video walkthrough call... 📹')} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
                <Video className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => {
              const isMe = msg.senderId === user.id || msg.senderRole === 'buyer';
              return (
                <div key={msg.id} className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                  {!isMe && (
                    <img src={msg.senderAvatar} alt="" className="w-7 h-7 rounded-full object-cover shrink-0" />
                  )}
                  <div className={`max-w-md p-4 rounded-3xl text-xs space-y-2 ${
                    isMe
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-none'
                  }`}>
                    <p className="leading-relaxed">{msg.text}</p>
                    
                    {msg.attachment && (
                      <div className="pt-2 border-t border-white/20 rounded-2xl overflow-hidden">
                        <img src={msg.attachment.url} alt="" className="w-full h-32 object-cover rounded-xl" />
                        <div className="text-[11px] font-bold mt-1">{msg.attachment.title}</div>
                      </div>
                    )}

                    <div className={`text-[10px] text-right ${isMe ? 'text-blue-100' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Input Box */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <button type="button" onClick={() => showToast('Attach property documents or images 📎')} className="p-2 text-slate-400 hover:text-slate-600">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              placeholder="Write a message to agent..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 py-2.5 px-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none"
            />
            <button
              type="submit"
              className="p-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
