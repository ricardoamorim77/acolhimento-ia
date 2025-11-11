import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useApp } from "@/contexts/AppContext";
import { useChat } from "@/contexts/ChatContext";
import { Heart, MessageCircle, BookOpen, Star, LogOut, Bell, Menu } from "lucide-react";
import { toast } from "sonner";

interface DashboardProps {
  setIsAuthenticated: (value: boolean) => void;
  userName: string;
  onNavigateToChat: () => void;
}

export default function Dashboard({ setIsAuthenticated, userName, onNavigateToChat }: DashboardProps) {
  const { dailyVerse, dailyReflection, favoriteVerses, addFavoriteVerse, notificationEnabled, setNotificationEnabled } = useApp();
  const { conversations } = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"home" | "favorites" | "history">("home");

  useEffect(() => {
    // Fechar sidebar em mobile por padrão
    if (window.innerWidth < 640) {
      setSidebarOpen(false);
    }
  }, []);

  const handleAddToFavorites = () => {
    if (dailyVerse && !favoriteVerses.some((v) => v.id === dailyVerse.id)) {
      addFavoriteVerse(dailyVerse);
      toast.success("Versículo adicionado aos favoritos! ⭐");
    } else {
      toast.info("Este versículo já está nos seus favoritos");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("acolhimento_user");
    setIsAuthenticated(false);
    toast.success("Até logo!");
  };

  const handleEnableNotifications = async () => {
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        setNotificationEnabled(true);
        toast.success("Notificações ativadas! 🔔");
      } else if (Notification.permission !== "denied") {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          setNotificationEnabled(true);
          toast.success("Notificações ativadas! 🔔");
        }
      }
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-full sm:w-72" : "w-0"} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 overflow-hidden shadow-lg fixed sm:relative z-40 h-full sm:h-auto`}>
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-bold text-gray-800">Acolhimento</h1>
              <p className="text-xs text-gray-500">IA Psicóloga Cristã</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 font-medium">Olá, {userName}! 💚</p>
        </div>

        <nav className="flex-1 p-3 sm:p-4 space-y-2">
          <button
            onClick={() => setActiveTab("home")}
            className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all text-sm sm:text-base ${
              activeTab === "home"
                ? "bg-gradient-to-r from-blue-100 to-green-100 text-green-700 border-l-4 border-green-500 font-semibold"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span>Reflexão do Dia</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab("favorites")}
            className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all text-sm sm:text-base ${
              activeTab === "favorites"
                ? "bg-gradient-to-r from-blue-100 to-green-100 text-green-700 border-l-4 border-green-500 font-semibold"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span>Favoritos ({favoriteVerses.length})</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all text-sm sm:text-base ${
              activeTab === "history"
                ? "bg-gradient-to-r from-blue-100 to-green-100 text-green-700 border-l-4 border-green-500 font-semibold"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span>Histórico</span>
            </div>
          </button>
        </nav>

        <div className="p-3 sm:p-4 space-y-2 border-t border-gray-200">
          <button
            onClick={handleEnableNotifications}
            className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all flex items-center gap-2 sm:gap-3 text-xs sm:text-sm ${
              notificationEnabled
                ? "bg-green-100 text-green-700 hover:bg-green-200"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="font-medium">{notificationEnabled ? "Notificações Ativas" : "Ativar Notificações"}</span>
          </button>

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

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-3 sm:p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="sm:hidden p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800 truncate">
              {activeTab === "home" && "Reflexão do Dia"}
              {activeTab === "favorites" && "Versículos Favoritos"}
              {activeTab === "history" && "Histórico"}
            </h2>
          </div>
          <Button
            onClick={onNavigateToChat}
            className="text-xs sm:text-sm bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-2 sm:px-4 py-2 sm:py-2 flex-shrink-0"
          >
            <MessageCircle className="w-4 h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Conversar com Psicóloga</span>
            <span className="sm:hidden">Chat</span>
          </Button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-3 sm:p-6">
          <div className="max-w-6xl mx-auto">
            {/* Home Tab */}
            {activeTab === "home" && (
              <div className="space-y-4 sm:space-y-6">
                {/* Versículo do Dia */}
                {dailyVerse && (
                  <Card className="p-6 sm:p-8 bg-gradient-to-br from-blue-50 to-green-50 border-0 shadow-lg">
                    <div className="flex items-start justify-between mb-3 sm:mb-4 gap-3">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-green-600 uppercase tracking-wide">Versículo do Dia</p>
                        <h3 className="text-xl sm:text-3xl font-bold text-gray-800 mt-1 sm:mt-2 break-words">{dailyVerse.reference}</h3>
                      </div>
                      <button
                        onClick={handleAddToFavorites}
                        className={`p-2 sm:p-3 rounded-full transition-all flex-shrink-0 ${
                          favoriteVerses.some((v) => v.id === dailyVerse.id)
                            ? "bg-yellow-400 text-white shadow-lg"
                            : "bg-white text-gray-400 hover:text-yellow-400 shadow"
                        }`}
                      >
                        <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                      </button>
                    </div>

                    <div className="bg-white rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 border-l-4 border-green-500">
                      <p className="text-sm sm:text-lg text-gray-700 leading-relaxed italic">{dailyVerse.text}</p>
                    </div>
                  </Card>
                )}

                {/* Reflexão Diária */}
                {dailyReflection && (
                  <Card className="p-6 sm:p-8 bg-white border-0 shadow-lg">
                    <div className="mb-3 sm:mb-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1 sm:mb-2">Reflexão Espiritual</h3>
                      <p className="text-xs sm:text-sm text-gray-500">
                        {new Date(dailyReflection.date).toLocaleDateString("pt-BR", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4 sm:p-6">
                        <p className="text-sm sm:text-lg text-gray-700 leading-relaxed">{dailyReflection.reflection}</p>
                      </div>

                      <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4 sm:p-6">
                        <h4 className="text-sm sm:text-base font-semibold text-green-700 mb-2">💭 Reflexão para o Dia</h4>
                        <p className="text-xs sm:text-base text-gray-700">
                          Dedique um tempo hoje para meditar neste versículo. Deixe que a Palavra de Deus trabalhe em seu coração e transforme suas perspectivas.
                        </p>
                      </div>
                    </div>
                  </Card>
                )}

                {/* Estatísticas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                  <Card className="p-4 sm:p-6 bg-white border-0 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm text-gray-600 font-medium">Conversas Ativas</p>
                        <p className="text-2xl sm:text-3xl font-bold text-blue-600 mt-1 sm:mt-2">{conversations.length}</p>
                      </div>
                      <MessageCircle className="w-10 h-10 sm:w-12 sm:h-12 text-blue-200 flex-shrink-0" />
                    </div>
                  </Card>

                  <Card className="p-4 sm:p-6 bg-white border-0 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm text-gray-600 font-medium">Versículos Favoritos</p>
                        <p className="text-2xl sm:text-3xl font-bold text-green-600 mt-1 sm:mt-2">{favoriteVerses.length}</p>
                      </div>
                      <Star className="w-10 h-10 sm:w-12 sm:h-12 text-green-200 fill-green-200 flex-shrink-0" />
                    </div>
                  </Card>

                  <Card className="p-4 sm:p-6 bg-white border-0 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm text-gray-600 font-medium">Dias Conectado</p>
                        <p className="text-2xl sm:text-3xl font-bold text-purple-600 mt-1 sm:mt-2">1</p>
                      </div>
                      <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-purple-200 fill-purple-200 flex-shrink-0" />
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {/* Favorites Tab */}
            {activeTab === "favorites" && (
              <div className="space-y-3 sm:space-y-4">
                {favoriteVerses.length === 0 ? (
                  <Card className="p-8 sm:p-12 text-center bg-white border-0 shadow-lg">
                    <Star className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-3 sm:mb-4" />
                    <p className="text-sm sm:text-lg text-gray-600">Você ainda não tem versículos favoritos</p>
                    <p className="text-xs sm:text-base text-gray-500 mt-2">Adicione versículos do dia para acessá-los aqui</p>
                  </Card>
                ) : (
                  favoriteVerses.map((verse) => (
                    <Card key={verse.id} className="p-4 sm:p-6 bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
                      <div className="flex items-start justify-between mb-2 sm:mb-3 gap-3">
                        <h3 className="text-lg sm:text-xl font-bold text-gray-800 break-words">{verse.reference}</h3>
                        <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-yellow-400 flex-shrink-0" />
                      </div>
                      <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4 italic">{verse.text}</p>
                      <div className="bg-blue-50 rounded-lg p-3 sm:p-4 border-l-4 border-blue-500">
                        <p className="text-xs sm:text-sm text-gray-700">{verse.reflection}</p>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            )}

            {/* History Tab */}
            {activeTab === "history" && (
              <div className="space-y-3 sm:space-y-4">
                {conversations.length === 0 ? (
                  <Card className="p-8 sm:p-12 text-center bg-white border-0 shadow-lg">
                    <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-3 sm:mb-4" />
                    <p className="text-sm sm:text-lg text-gray-600">Você ainda não tem conversas</p>
                    <p className="text-xs sm:text-base text-gray-500 mt-2">Comece uma conversa com a psicóloga para ver o histórico aqui</p>
                  </Card>
                ) : (
                  conversations.map((conv) => (
                    <Card key={conv.id} className="p-4 sm:p-6 bg-white border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-semibold text-gray-800 truncate">{conv.title}</h3>
                          <p className="text-xs sm:text-sm text-gray-500 mt-1">{conv.messages.length} mensagens</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(conv.updatedAt).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-500 flex-shrink-0" />
                      </div>
                    </Card>
                  ))
                )}
              </div>
            )}
          </div>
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
