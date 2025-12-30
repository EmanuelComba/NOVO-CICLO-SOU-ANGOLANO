import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, Loader2 } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";


// Declaração para elemento customizado
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'vturb-smartplayer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        id?: string;
        style?: React.CSSProperties;
      };
    }
  }
}

const Activation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sessionId } = location.state || {};
  
  const [playerName, setPlayerName] = useState<string>("");
  const [totalEarned, setTotalEarned] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadSession = async () => {
      if (!sessionId) {
        navigate("/");
        return;
      }

      try {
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
      } catch (error) {
        navigate("/");
      } finally {
        setIsLoading(false);
      }
    };

    loadSession();
  }, [sessionId, navigate]);

  // Timer para mostrar botão após 1 minuto e 50 segundos (110 segundos)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 110000);

    return () => clearTimeout(timer);
  }, []);

  

  const totalFee = 6000;

  const handleValidate = () => {
    window.open("https://sou-angolano-taxa.vercel.app/", "_blank");
    
    // Simular pagamento após abrir checkout (em produção, isso viria de webhook)
    setTimeout(() => {
      setIsPaid(true);
      toast.success("Pagamento confirmado!");
    }, 3000);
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
      <div className="w-full max-w-2xl space-y-6">
        {/* Parabéns e Valor Total */}
        <div className="bg-gradient-to-br from-secondary/20 via-card to-card rounded-3xl p-6 border-4 border-secondary shadow-strong text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CheckCircle className="w-8 h-8 text-secondary animate-pulse" />
            <h1 className="text-2xl md:text-3xl font-black text-foreground">
              Parabéns, {playerName}!
            </h1>
          </div>
          <div className="bg-gradient-button rounded-2xl p-6 shadow-glow border-2 border-secondary">
            <p className="text-sm font-bold text-foreground mb-2">💰 TOTAL GANHO 💰</p>
            <p className="text-5xl md:text-6xl font-black text-primary drop-shadow-lg">
              {totalEarned?.toLocaleString('pt-AO')} Kz
            </p>
          </div>
        </div>

        {/* Vídeo Instrucional */}
        <div className="bg-card rounded-3xl p-6 space-y-4 border-2 border-border shadow-strong">
          <h2 className="text-xl font-bold text-foreground text-center mb-4">
            Veja o video de como retirar todo valor de forma segura
          </h2>

          {/* Vídeo - Container fixo */}
          <div 
            ref={videoContainerRef} 
            className="w-full relative overflow-hidden"
            style={{ 
              minHeight: '360px',
              isolation: 'isolate'
            }}
          >
            <div id="ifr_6919f515bb9b1aec29fc3b0b_wrapper" style={{ margin: '0 auto', width: '100%', maxWidth: '400px' }}>
              <div style={{ position: 'relative', padding: '126.66666666666666% 0 0 0' }} id="ifr_6919f515bb9b1aec29fc3b0b_aspect">
                <iframe 
                  frameBorder="0" 
                  allowFullScreen 
                  src={`https://scripts.converteai.net/dad365e8-c9eb-449c-82d2-a8021aa0a991/players/6954090a818b1961afdbd694/v4/embed.html${window.location.search || '?'}&vl=${encodeURIComponent(window.location.href)}`}
                  id="ifr_6954090a818b1961afdbd694" 
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
                  referrerPolicy="origin"
                />
              </div>
            </div>
          </div>

          {/* Botão RETIRAR AGORA - centralizado após vídeo */}
          {showButton && (
            <div className="pt-6 space-y-3">
              <Button
                onClick={handleValidate}
                className="w-full h-16 text-xl font-bold bg-gradient-button hover:scale-105 transition-transform duration-300 shadow-glow rounded-2xl"
              >
                💳 RETIRAR AGORA
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Investimento único para validação, recebimento em até 24h
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Activation;
