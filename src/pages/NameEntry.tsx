import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Testimonials } from "@/components/Testimonials";
import influencer1 from "@/assets/influencer-buluzinha.jpg";
import influencer2 from "@/assets/influencer-beach.jpg";
import influencer3 from "@/assets/influencer-dubai.jpg";

const NameEntry = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = async () => {
    if (!name.trim()) {
      toast.error("Por favor, insira o seu nome!");
      return;
    }

    if (name.trim().length < 2) {
      toast.error("Nome muito curto!");
      return;
    }

    setIsLoading(true);

    try {
      // Criar jogador
      const { data: player, error: playerError } = await supabase
        .from("players")
        .insert({ name: name.trim() })
        .select()
        .single();

      if (playerError) throw playerError;

      // Criar sessão de jogo
      const { data: session, error: sessionError } = await supabase
        .from("game_sessions")
        .insert({ 
          player_id: player.id,
          current_question: 1,
          total_earned: 0,
          completed: false
        })
        .select()
        .single();

      if (sessionError) throw sessionError;

      // Navegar para o quiz
      navigate("/quiz", { state: { sessionId: session.id, playerName: name.trim() } });
    } catch (error: any) {
      toast.error("Erro ao iniciar o jogo. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-angola flex flex-col items-center justify-center p-6 py-12">
      <div className="w-full max-w-4xl space-y-8">
        {/* Mascote */}
        <div className="flex flex-col items-center space-y-4">
          <div className="text-8xl">🦌</div>
          <h2 className="text-3xl font-black text-card text-center">
            Mostre que conheces Angola
          </h2>
        </div>

      {/* Info */}
      <div className="bg-card rounded-2xl p-6 text-center">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Responda 10 perguntas sobre Angola e ganhe até{" "}
          <span className="font-bold text-secondary">125.000 Kz</span>!
        </p>
      </div>

      {/* Seção de influenciadores */}
      <div className="mt-8">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-card mb-6">
          Influenciadores que Apoiam esta Causa
        </h2>
        <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
          <div className="relative group">
            <img src={influencer1} alt="Buluzinha - Influenciadora" className="w-full h-auto rounded-xl shadow-lg transform group-hover:scale-105 transition-transform duration-300" loading="lazy" />
          </div>
          <div className="relative group">
            <img src={influencer2} alt="Influenciadora na Praia" className="w-full h-auto rounded-xl shadow-lg transform group-hover:scale-105 transition-transform duration-300" loading="lazy" />
          </div>
          <div className="relative group">
            <img src={influencer3} alt="Influenciadora no Dubai" className="w-full h-auto rounded-xl shadow-lg transform group-hover:scale-105 transition-transform duration-300" loading="lazy" />
          </div>
        </div>
      </div>

      {/* Input de nome */}
      <div className="bg-card rounded-3xl p-8 md:p-10 space-y-6 border-4 border-secondary shadow-strong max-w-lg mx-auto">
          <div className="space-y-4">
            <h3 className="text-card text-2xl md:text-3xl font-black text-center">
              Qual é o seu nome?
            </h3>
            <p className="text-muted-foreground text-center text-sm">
              Insira o seu nome para começar a jogar
            </p>
            <Input
              id="name"
              type="text"
              placeholder="Digite o seu nome completo..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleStart()}
              className="h-14 text-lg bg-background border-2 border-border focus:border-secondary rounded-xl text-center font-semibold"
              maxLength={50}
              disabled={isLoading}
            />
          </div>

          <Button
            onClick={handleStart}
            disabled={isLoading}
            className="w-full h-16 text-xl font-bold bg-gradient-button hover:scale-105 transition-transform duration-300 shadow-glow rounded-2xl"
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              "🎮 COMEÇAR JOGO"
            )}
          </Button>
        </div>

        {/* Depoimentos */}
        <div className="mt-12">
          <Testimonials />
        </div>
      </div>
    </div>
  );
};

export default NameEntry;