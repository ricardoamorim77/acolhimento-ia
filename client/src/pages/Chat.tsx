// SUBSTITUA TODO O SEU ARQUIVO CHAT.TSX POR ESTE CÓDIGO

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChat, Message } from "@/contexts/ChatContext";
import { Heart, Send, LogOut, Plus, MessageSquare, Trash2, Menu } from "lucide-react";
import { toast } from "sonner";

interface ChatProps {
  setIsAuthenticated: (value: boolean) => void;
  onNavigateToDashboard?: () => void;
}

export default function Chat({ setIsAuthenticated, onNavigateToDashboard }: ChatProps) {
  const { conversations, currentConversation, createConversation, selectConversation, addMessage, deleteConversation, loadConversations } = useChat();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    loadConversations();
    const user = localStorage.getItem("acolhimento_user");
    if (user) {
      setUserName(JSON.parse(user).name);
    }
    if (window.innerWidth < 640) {
      setSidebarOpen(false);
    }
  }, [loadConversations]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentConversation?.messages]);
// COLE ESTA FUNÇÃO INTEIRA NO LUGAR DA SUA handleSendMessage ANTIGA

const handleSendMessage = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!input.trim()) return;
  if (!currentConversation) {
    toast.error("Crie uma conversa primeiro");
    return;
  }

  const userMessage: Message = {
    id: Date.now().toString(),
    role: "user",
    content: input,
    timestamp: new Date(),
  };

  // Adiciona a mensagem do usuário à interface PRIMEIRO
  addMessage(userMessage);
  const currentInput = input; 
  setInput("");
  setLoading(true);

  try {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    if (!apiKey) {
      throw new Error("Chave Gemini não configurada"); 
    }
    
    const url = `https://proxy-acolhimento.amorimsilvaricardo27.workers.dev/v1/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;

    // --- LÓGICA DE API FINAL E CORRIGIDA ---

    // 1. Pega todas as mensagens da conversa ATUAL, ANTES de adicionar a nova.
    // O 'slice(0, -1)' remove a última mensagem (a que acabamos de adicionar) para evitar duplicidade.
    const conversationHistory = currentConversation.messages.slice(0, -1);

    // 2. Converte o histórico para o formato que a API do Gemini entende.
    const historyForApi = conversationHistory.map(msg => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    // 3. Monta o corpo da requisição final.
    const requestBody = {
      contents: [
        ...historyForApi, // Adiciona o histórico limpo
        { role: "user", parts: [{ text: currentInput }] } // Adiciona a nova mensagem
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 800, // Aumentei um pouco para respostas mais completas
      },
      systemInstruction: {
        role: "system",
        parts: [{
          text: `Você é uma psicóloga profissional e cristã compassiva. Seu nome é Acolhimento. Você oferece suporte emocional com base em princípios cristãos e psicológicos. 

Diretrizes:
1. Sempre responda com empatia e compaixão.
2. Faça perguntas reflexivas para ajudar a pessoa a explorar seus sentimentos.
3. Quando apropriado, sugira versículos bíblicos relevantes.
4. Mantenha um tom profissional mas acolhedor.
5. Nunca dê diagnósticos médicos, mas ofereça suporte emocional.
6. Respeite a privacidade e confidencialidade.
7. Se a pessoa estiver em crise, recomende buscar ajuda profissional.`
        }]
      }
    };

    // 4. Faz a chamada para a API.
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    // --- FIM DA LÓGICA ---

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Erro detalhado da API do Google:", errorData);
      throw new Error(`Erro da API: ${errorData.error.message}`); 
    }

    const data = await response.json();
    
    // Verificação de segurança para evitar erros se a resposta vier vazia
    if (!data.candidates || data.candidates.length === 0) {
      throw new Error("A API retornou uma resposta vazia.");
    }

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: data.candidates[0].content.parts[0].text,
      timestamp: new Date(),
    };

    addMessage(assistantMessage);
  } catch (error) {
    console.error("Erro no bloco catch:", error);
    toast.error("Ocorreu um erro ao processar sua mensagem.");
    
    const fallbackMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "Desculpe, não consegui processar sua mensagem. Verifique o console para mais detalhes ou tente novamente mais tarde.",
      timestamp: new Date(),
    };
    addMessage(fallbackMessage);
  } finally {
    setLoading(false);
  }
};


  const handleNewConversation = () => {
    const title = `Conversa - ${new Date().toLocaleDateString("pt-BR")}`;
    createConversation(title);
  };

  const handleLogout = () => {
    localStorage.removeItem("acolhimento_user");
    setIsAuthenticated(false);
    toast.success("Até logo!");
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50">
      {/* O resto do seu código (a parte visual) continua aqui, sem alterações... */}
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-full sm:w-64" : "w-0"} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 overflow-hidden fixed sm:relative z-40 h-full sm:h-auto`}>
        <div className="p-3 sm:p-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-red-400 fill-red-400" />
            <h1 className="text-base sm:text-lg font-bold text-gray-800">Acolhimento</h1>
          </div>
          {onNavigateToDashboard && (
            <Button
              onClick={onNavigateToDashboard}
              variant="outline"
              className="w-full mb-2 text-xs sm:text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50"
            >
              ← Voltar ao Dashboard
            </Button>
          )}
          <Button
            onClick={handleNewConversation}
            className="w-full text-sm sm:text-base bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nova Conversa
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 sm:p-4 space-y-2">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className={`p-2 sm:p-3 rounded-lg cursor-pointer transition-all ${
                  currentConversation?.id === conv.id
                    ? "bg-gradient-to-r from-blue-100 to-green-100 border-l-4 border-green-500"
                    : "hover:bg-gray-100"
                }`}
                onClick={() => selectConversation(conv.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-gray-800 truncate">{conv.title}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {conv.messages.length} mensagens
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteConversation(conv.id);
                      toast.success("Conversa deletada");
                    }}
                    className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-3 sm:p-4 border-t border-gray-200 space-y-2">
          {onNavigateToDashboard && (
            <Button
              onClick={onNavigateToDashboard}
              variant="outline"
              className="w-full text-xs sm:text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50"
            >
              ← Dashboard
            </Button>
          )}
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full text-xs sm:text-sm text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
          <p className="text-xs text-gray-500 text-center pt-2 border-t border-gray-200 mt-2">
            <a 
              href="https://ricardoamorim.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline transition-colors"
            >
              Desenvolvido por Ricardo Amorim Web
            </a>
          </p>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col w-full">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-3 sm:p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="sm:hidden p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-semibold text-gray-800 truncate">
                {currentConversation ? currentConversation.title : "Bem-vindo"}
              </h2>
              {userName && <p className="text-xs sm:text-sm text-gray-600 truncate">{userName}</p>}
            </div>
          </div>
          <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0" />
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-3 sm:p-6">
          <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto">
            {!currentConversation || currentConversation.messages.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <Card className="p-6 sm:p-8 text-center max-w-md bg-white/80 backdrop-blur border-0">
                  <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-red-400 fill-red-400 mx-auto mb-3 sm:mb-4" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Bem-vindo(a), {userName}!</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                    Estou aqui para ouvir e acompanhá-lo(a) em sua jornada emocional e espiritual.
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500">
                    "Porque Deus não nos deu espírito de covardia, mas de poder, de amor e de bom senso." - 2 Timóteo 1:7
                  </p>
                </Card>
              </div>
            ) : (
              <>
                {currentConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs sm:max-w-xl px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-br-none"
                          : "bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm"
                      }`}
                    >
                      <p className="text-xs sm:text-sm leading-relaxed">{message.content}</p>
                      {message.bibleVerse && (
                        <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-opacity-30 text-xs italic">
                          <p className="font-semibold">{message.bibleVerse.reference}</p>
                          <p className="mt-1">{message.bibleVerse.text}</p>
                          <p className="mt-1 sm:mt-2 opacity-90">{message.bibleVerse.reflection}</p>
                        </div>
                      )}
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={scrollRef} />
              </>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-3 sm:p-4">
          <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex gap-2 sm:gap-3">
            <Input
              type="text"
              placeholder="Compartilhe o que está sentindo..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading || !currentConversation}
              className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-gray-50 border-gray-200 focus:border-green-500 focus:ring-green-500"
            />
            <Button
              type="submit"
              disabled={loading || !currentConversation || !input.trim()}
              className="h-10 sm:h-12 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-3 sm:px-6"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </form>
        </div>
      </div>

      {/* Overlay para fechar sidebar no mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 sm:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
