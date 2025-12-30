import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logoPrincipal from "@/assets/logo-principal.png";
import { CountdownTimer } from "@/components/CountdownTimer";
const Welcome = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    setIsLoaded(true);
  }, []);
  return <div className="min-h-screen bg-gradient-angola flex flex-col items-center justify-center p-6 md:p-8 overflow-hidden relative">
      {/* Padrão de fundo decorativo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-secondary rounded-full" />
        <div className="absolute bottom-10 right-10 w-40 h-40 border-4 border-secondary rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 border-4 border-secondary rounded-full" />
      </div>

      {/* Conteúdo principal */}
      <div className={cn("w-full max-w-4xl z-10 space-y-8 transition-all duration-1000", isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}>
        {/* Logo */}
        <div className="flex justify-center mb-6">
          
        </div>

        {/* Countdown Timer */}
        <CountdownTimer />

        {/* Pergunta persuasiva principal */}
        <div className="text-center space-y-4 bg-card/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border-2 border-secondary/30">
          <div className="inline-block bg-secondary/20 text-secondary px-4 py-2 rounded-full text-sm md:text-base font-bold mb-2 border border-secondary/40">
            🎉 PROMOÇÃO ESPECIAL DE NOVEMBRO 🎉
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-secondary drop-shadow-lg leading-tight">
            Você Quer Ganhar Dinheiro Respondendo Sobre Angola?
          </h1>
          <div className="space-y-3">
            <p className="text-2xl md:text-4xl font-bold text-card leading-tight">
              Ganhe até <span className="text-secondary text-4xl md:text-5xl">165.000 Kz</span>
            </p>
            <div className="bg-secondary/10 rounded-xl p-4 border border-secondary/30 max-w-xl mx-auto">
              <p className="text-base md:text-lg text-card/90 font-medium">
                <span className="line-through text-card/60">Antes era 70.000 Kz</span>
                <br />
                <span className="text-secondary font-bold text-xl">Agora é 165.000 Kz!</span>
              </p>
            </div>
            <p className="text-lg md:text-xl text-card/90 font-medium max-w-2xl mx-auto">
              Neste mês de Novembro estamos a disponibilizar esses valores para ajudar nas compras das épocas festivas.
              <br />
              <span className="text-secondary font-bold">Aproveite e comece agora!</span>
            </p>
          </div>
        </div>

        {/* Botão de começar */}
        <div className={cn("flex justify-center transition-all duration-1000 delay-500", isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}>
          <Button onClick={() => navigate("/nome")} className="w-full max-w-md h-16 text-xl md:text-2xl font-bold bg-gradient-button hover:scale-105 transition-transform duration-300 shadow-glow rounded-2xl">
            Começar Agora
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center text-card/60 text-sm mt-4">
          
        </div>
      </div>
    </div>;
};
export default Welcome;