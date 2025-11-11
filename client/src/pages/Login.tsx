import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Heart, Leaf } from "lucide-react";
import { toast } from "sonner";

interface LoginProps {
  setIsAuthenticated: (value: boolean) => void;
}

export default function Login({ setIsAuthenticated }: LoginProps) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error("Por favor, digite seu nome");
      return;
    }

    setLoading(true);
    
    // Simular delay de autenticação
    setTimeout(() => {
      localStorage.setItem("acolhimento_user", JSON.stringify({ name, loginDate: new Date() }));
      setIsAuthenticated(true);
      toast.success(`Bem-vindo(a), ${name}! 💚`);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50 flex flex-col items-center justify-center p-3 sm:p-4 md:p-6">
      {/* Versículo inspirador no topo com imagem */}
      <div className="w-full max-w-2xl mb-6 sm:mb-8 text-center">
        {/* Imagem de Jesus */}
        <div className="mb-4 sm:mb-6 flex justify-center">
          <img 
            src="/jesus-1.jpg" 
            alt="Jesus" 
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full object-cover shadow-lg border-4 border-white"
          />
        </div>
        <p className="text-sm sm:text-base md:text-lg text-gray-700 italic leading-relaxed">
          "<strong>Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.</strong>"
        </p>
        <p className="text-xs sm:text-sm text-gray-500 mt-2">Mateus 11:28</p>
      </div>

      <div className="w-full max-w-md">
        {/* Header com ícones */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center gap-2 mb-3 sm:mb-4">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-red-400 fill-red-400" />
            <Leaf className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-red-400 fill-red-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-1 sm:mb-2">Acolhimento</h1>
          <p className="text-sm sm:text-base text-gray-600">Sua companhia espiritual e emocional</p>
        </div>

        {/* Card de Login */}
        <Card className="p-6 sm:p-8 shadow-lg border-0 bg-white/95 backdrop-blur">
          <form onSubmit={handleLogin} className="space-y-5 sm:space-y-6">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Como você gostaria de ser chamado(a)?
              </label>
              <Input
                type="text"
                placeholder="Digite seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 sm:h-12 text-sm sm:text-base bg-gradient-to-r from-blue-50 to-green-50 border-green-200 focus:border-green-500 focus:ring-green-500"
                disabled={loading}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-10 sm:h-12 text-sm sm:text-base bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-semibold rounded-lg transition-all duration-300"
            >
              {loading ? "Entrando..." : "Entrar"}
            </Button>
          </form>

          {/* Informações adicionais */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-600 text-center mb-3 sm:mb-4">
              Bem-vindo ao Acolhimento, um espaço seguro para conversar
            </p>
            
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start gap-2 sm:gap-3">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 fill-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs sm:text-sm text-gray-700">
                  <strong>Escuta Empática:</strong> Uma psicóloga IA treinada para ouvir e compreender
                </p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs sm:text-sm text-gray-700">
                  <strong>Fé e Esperança:</strong> Versículos bíblicos personalizados para sua jornada
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Rodapé com créditos */}
      <div className="w-full text-center mt-8 sm:mt-10 px-4 pb-4">
        <p className="text-xs text-gray-500">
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
  );
}
