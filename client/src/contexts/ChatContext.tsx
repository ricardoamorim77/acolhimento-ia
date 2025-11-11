import React, { createContext, useContext, useState, useCallback } from "react";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  bibleVerse?: {
    reference: string;
    text: string;
    reflection: string;
  };
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

interface ChatContextType {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  createConversation: (title: string) => Conversation;
  selectConversation: (id: string) => void;
  addMessage: (message: Message) => void;
  deleteConversation: (id: string) => void;
  clearAllConversations: () => void;
  loadConversations: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);

  // Carregar conversas do localStorage
  const loadConversations = useCallback(() => {
    try {
      const saved = localStorage.getItem("acolhimento_conversations");
      if (saved) {
        const parsed = JSON.parse(saved);
        const conversations = parsed.map((conv: any) => ({
          ...conv,
          createdAt: new Date(conv.createdAt),
          updatedAt: new Date(conv.updatedAt),
          messages: conv.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          })),
        }));
        setConversations(conversations);
        if (conversations.length > 0) {
          setCurrentConversation(conversations[0]);
        }
      }
    } catch (error) {
      console.error("Erro ao carregar conversas:", error);
    }
  }, []);

  // Salvar conversas no localStorage
  const saveConversations = useCallback((convs: Conversation[]) => {
    try {
      localStorage.setItem("acolhimento_conversations", JSON.stringify(convs));
    } catch (error) {
      console.error("Erro ao salvar conversas:", error);
    }
  }, []);

  const createConversation = useCallback(
    (title: string) => {
      const newConversation: Conversation = {
        id: Date.now().toString(),
        title,
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const updated = [newConversation, ...conversations];
      setConversations(updated);
      setCurrentConversation(newConversation);
      saveConversations(updated);
      return newConversation;
    },
    [conversations, saveConversations]
  );

  const selectConversation = useCallback((id: string) => {
    const conv = conversations.find((c) => c.id === id);
    if (conv) {
      setCurrentConversation(conv);
    }
  }, [conversations]);

  const addMessage = useCallback(
    (message: Message) => {
      if (!currentConversation) return;

      const updated = conversations.map((conv) => {
        if (conv.id === currentConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, message],
            updatedAt: new Date(),
          };
        }
        return conv;
      });

      setConversations(updated);
      setCurrentConversation(updated.find((c) => c.id === currentConversation.id) || null);
      saveConversations(updated);
    },
    [currentConversation, conversations, saveConversations]
  );

  const deleteConversation = useCallback(
    (id: string) => {
      const updated = conversations.filter((c) => c.id !== id);
      setConversations(updated);
      if (currentConversation?.id === id) {
        setCurrentConversation(updated[0] || null);
      }
      saveConversations(updated);
    },
    [conversations, currentConversation, saveConversations]
  );

  const clearAllConversations = useCallback(() => {
    setConversations([]);
    setCurrentConversation(null);
    saveConversations([]);
  }, [saveConversations]);

  return (
    <ChatContext.Provider
      value={{
        conversations,
        currentConversation,
        createConversation,
        selectConversation,
        addMessage,
        deleteConversation,
        clearAllConversations,
        loadConversations,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat deve ser usado dentro de ChatProvider");
  }
  return context;
}
