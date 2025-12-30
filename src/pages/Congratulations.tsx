import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, PartyPopper, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Congratulations = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sessionId } = location.state || {};
  
  const [playerName, setPlayerName] = useState<string>("");
  const [totalEarned, setTotalEarned] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      if (!sessionId) {
        navigate("/");
        return;
      }

      try {
        // Buscar dados verificados do banco
        const { data: session, error } = await supabase
          .from("game_sessions")
          .select("*, players(name)")
          .eq("id", sessionId)
          .eq("completed", true)
          .eq("is_verified", true)
          .maybeSingle();

        if (error || !session) {
          toast.error("Sessão inválida ou não verificada");
          navigate("/");
          return;
        }

        setPlayerName(session.players.name);
        setTotalEarned(session.total_earned);
        
        // Confetes ao carregar
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
          confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#FFD700', '#FF0000', '#000000']
          });
          confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#FFD700', '#FF0000', '#000000']
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        };

        frame();
      } catch (error) {
        navigate("/");
      } finally {
        setIsLoading(false);
      }
    };

    loadSession();
  }, [sessionId, navigate]);

  const handleLiberate = () => {
    navigate("/retirada", {
      state: { sessionId },
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-angola flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-card animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-angola flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Animação de comemoração */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <PartyPopper className="w-32 h-32 text-secondary animate-bounce" />
          </div>
          <div className="relative z-10 pt-20">
            <Trophy className="w-24 h-24 text-secondary mx-auto animate-pulse" />
          </div>
        </div>

        {/* Mensagem de parabéns */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-black text-card">
            🎊 Parabéns, {playerName}!
          </h1>
          <p className="text-xl text-card/90 leading-relaxed font-semibold">
            Você provou que conhece verdadeiramente Angola!
          </p>
          <p className="text-lg text-card/80 leading-relaxed">
            Acertou todas as perguntas com maestria. És um verdadeiro angolano! 🇦🇴
          </p>
        </div>

        {/* Valor ganho */}
        <div className="bg-gradient-to-br from-secondary/10 via-card to-card rounded-3xl p-8 space-y-4 border-4 border-secondary shadow-strong">
          <p className="text-lg font-semibold text-foreground">
            🏆 O Seu Prémio Conquistado
          </p>
          <p className="text-xl font-bold text-primary leading-relaxed">
            Por demonstrar amor e conhecimento pela nossa querida Angola!
          </p>
          <div className="pt-4 border-t-2 border-secondary">
            <p className="text-base text-muted-foreground mb-3 font-medium">Valor total conquistado:</p>
            <p className="text-5xl font-black text-secondary animate-pulse">
              {totalEarned?.toLocaleString('pt-AO')} Kz
            </p>
          </div>
          <div className="bg-secondary/10 rounded-xl p-3 mt-4">
            <p className="text-sm text-foreground font-medium">
              💝 Este prémio é seu por direito! Parabéns pela dedicação e conhecimento.
            </p>
          </div>
        </div>

        {/* Botões de ação */}
        <div className="space-y-4">
          <Button
            onClick={handleLiberate}
            className="w-full h-16 text-xl font-bold bg-gradient-button hover:scale-105 transition-transform duration-300 shadow-glow rounded-2xl"
          >
            Liberar Agora
          </Button>

          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="w-full h-14 text-lg font-semibold rounded-2xl border-2 border-card text-card hover:bg-card/10"
          >
            Jogar Novamente
          </Button>
        </div>

        {/* Mascote de celebração */}
        <div className="text-8xl animate-bounce">
          🦌🎉
        </div>
      </div>
    </div>
  );
};

export default Congratulations;