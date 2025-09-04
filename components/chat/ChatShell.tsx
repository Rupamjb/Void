"use client";

import { useState, useEffect, useRef } from "react";
import Sidebar from "./Sidebar";
import MessageList, { ChatMessage } from "./MessageList";
import ChatInput from "./ChatInput";
import Loader from "./Loader";

export type Chat = {
  id: string;
  title: string;
  messages: ChatMessage[];
};

export default function ChatShell() {
  const [chats, setChats] = useState<Chat[]>([
    {
      id: "chat-1",
      title: "New Chat",
      messages: [
        {
          id: "sys-1",
          role: "assistant",
          content:
            "Hi! I'm Void — ask me anything about ARGO floats, ocean data, or run a map/table preview.",
        },
      ],
    },
  ]);
  const [currentChatId, setCurrentChatId] = useState("chat-1");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const currentChat = chats.find(chat => chat.id === currentChatId);
  const messages = currentChat?.messages || [];

  const handleSend = async (text: string) => {
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: text };
    
    // Add user message to current chat
    setChats(prevChats => 
      prevChats.map(chat => 
        chat.id === currentChatId 
          ? { ...chat, messages: [...chat.messages, userMsg] }
          : chat
      )
    );

    // Update chat title if it's the first user message
    if (currentChat && currentChat.messages.length === 1) {
      const newTitle = text.length > 30 ? text.substring(0, 30) + "..." : text;
      setChats(prevChats => 
        prevChats.map(chat => 
          chat.id === currentChatId 
            ? { ...chat, title: newTitle }
            : chat
        )
      );
    }

    // Show loading state
    setIsLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate AI response
    const lower = text.toLowerCase();
    let aiResponse: ChatMessage;
    
    if (lower.includes("map")) {
      aiResponse = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Here's a quick map preview of the area you asked. (In production, this will render your Mapbox layer.)",
        kind: "map",
        map: { lat: 20, lng: 72, zoom: 2 },
      };
    } else if (lower.includes("table")) {
      aiResponse = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Sample ARGO profile table:",
        kind: "table",
        table: {
          columns: ["Float ID", "Date", "Lat", "Lon", "Depth(m)", "Temp(°C)"],
          rows: [
            ["3901857", "2023-03-08", "12.5", "73.2", "1000", "3.12"],
            ["3901857", "2023-03-22", "12.8", "72.9", "1500", "2.81"],
          ],
        },
      };
    } else {
      aiResponse = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Got it. (This is a stub reply.) I'll translate your request to SQL/RAG in the backend.",
      };
    }

    // Add AI response to current chat
    setChats(prevChats => 
      prevChats.map(chat => 
        chat.id === currentChatId 
          ? { ...chat, messages: [...chat.messages, aiResponse] }
          : chat
      )
    );

    // Hide loading state
    setIsLoading(false);
  };

  const handleNewChat = () => {
    const newChatId = crypto.randomUUID();
    const newChat: Chat = {
      id: newChatId,
      title: "New Chat",
      messages: [
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "Hi! I'm Void — ask me anything about ARGO floats, ocean data, or run a map/table preview.",
        },
      ],
    };
    setChats(prev => [...prev, newChat]);
    setCurrentChatId(newChatId);
    
    // Force scroll after chat switch
    setTimeout(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  const handleDeleteChat = (chatId: string) => {
    if (chats.length === 1) return; // Don't delete the last chat
    
    setChats(prev => prev.filter(chat => chat.id !== chatId));
    
    // If we deleted the current chat, switch to the first remaining chat
    if (chatId === currentChatId) {
      const remainingChats = chats.filter(chat => chat.id !== chatId);
      if (remainingChats.length > 0) {
        setCurrentChatId(remainingChats[0].id);
      }
    }
  };

  const handleSelectChat = (chatId: string) => {
    setCurrentChatId(chatId);
    
    // Force scroll after chat switch
    setTimeout(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  // Auto-scroll to bottom when new messages are added or chat changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'smooth'
        });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [messages, isLoading, currentChatId]);

  return (
    <div className="fixed inset-0 h-screen w-full bg-black text-white">
      <div className="h-full grid grid-cols-[auto,1fr]">
        <Sidebar 
          chats={chats}
          currentChatId={currentChatId}
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
          onDeleteChat={handleDeleteChat}
        />
        <div className="h-full flex flex-col">
          {/* top brand like ChatGPT */}
          <div className="flex-shrink-0 px-6 pt-4 pb-2 bg-black border-b border-white/5 z-10">
            <span className="text-sm font-large tracking-wide text-white/80">Void</span>
          </div>

          {/* messages container with proper scrolling */}
          <div 
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto chat-scrollbar"
            style={{ minHeight: 0, maxHeight: 'calc(100vh - 140px)' }}
          >
            <div className="w-full max-w-3xl mx-auto px-6 py-4 min-h-full">
              <MessageList messages={messages} />
              {isLoading && (
                <div className="flex items-center gap-3 mt-6 mb-4">
                  <Loader />
                  <span className="text-white/70 text-sm">AI is thinking...</span>
                </div>
              )}
              {/* Invisible element to scroll to */}
              <div ref={messagesEndRef} className="h-1" />
            </div>
          </div>

          {/* input (always at bottom) */}
          <div className="flex-shrink-0 border-t border-white/5 bg-black z-10 sticky bottom-0">
            <div className="max-w-4xl mx-auto px-4 py-4">
              <ChatInput onSend={handleSend} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
