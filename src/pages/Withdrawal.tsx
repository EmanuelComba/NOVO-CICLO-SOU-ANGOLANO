import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Building2, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Withdrawal = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sessionId } = location.state || {};
  
  const [playerName, setPlayerName] = useState<string>("");
  const [totalEarned, setTotalEarned] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [iban, setIban] = useState<string>("");
  const [multicaixaNumber, setMulticaixaNumber] = useState<string>("");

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
          toast.error("Sessão inválida ou não completada");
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

  const handleIbanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); // Remove não-dígitos
    if (value.length > 21) value = value.slice(0, 21);
    setIban(value);
  };

  const handleMulticaixaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 9) value = value.slice(0, 9);
    setMulticaixaNumber(value);
  };

  const handleWithdraw = () => {
    if (!paymentMethod) {
      return;
    }

    if (paymentMethod === "bank" && iban.length !== 21) {
      return;
    }

    if (paymentMethod === "multicaixa" && multicaixaNumber.length !== 9) {
      return;
    }

    // Redirecionar para página de ativação
    navigate("/ativacao", {
      state: {
        playerName,
        totalEarned,
        sessionId,
        paymentMethod,
        accountInfo: paymentMethod === "bank" ? iban : multicaixaNumber,
      },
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
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="text-6xl mb-4">🇦🇴</div>
          <h1 className="text-3xl font-black text-card">
            Olá, {playerName}!
          </h1>
          <p className="text-xl text-card/90">
            Retira os teus dados
          </p>
        </div>

        {/* Total ganho */}
        <div className="bg-card rounded-3xl p-6 text-center border-4 border-secondary shadow-strong">
          <p className="text-sm text-muted-foreground mb-2">Valor disponível:</p>
          <p className="text-4xl font-black text-secondary">
            {totalEarned?.toLocaleString('pt-AO')} Kz
          </p>
        </div>

        {/* Métodos de pagamento */}
        <div className="bg-card rounded-3xl p-6 space-y-6 border-2 border-border shadow-strong">
          <h2 className="text-xl font-bold text-foreground text-center">
            Escolha o método de retirada
          </h2>

          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            {/* Multicaixa Express */}
            <div className="flex items-center space-x-3 p-4 rounded-2xl border-2 border-border hover:border-secondary transition-colors cursor-pointer">
              <RadioGroupItem value="multicaixa" id="multicaixa" />
              <Label htmlFor="multicaixa" className="flex-1 cursor-pointer flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-secondary" />
                <div>
                  <p className="font-bold text-foreground">Multicaixa Express</p>
                  <p className="text-sm text-muted-foreground">Pagamento rápido e seguro</p>
                </div>
              </Label>
            </div>

            {/* Transferência Bancária */}
            <div className="flex items-center space-x-3 p-4 rounded-2xl border-2 border-border hover:border-secondary transition-colors cursor-pointer">
              <RadioGroupItem value="bank" id="bank" />
              <Label htmlFor="bank" className="flex-1 cursor-pointer flex items-center gap-3">
                <Building2 className="w-6 h-6 text-secondary" />
                <div>
                  <p className="font-bold text-foreground">Transferência Bancária</p>
                  <p className="text-sm text-muted-foreground">Direto para sua conta</p>
                </div>
              </Label>
            </div>
          </RadioGroup>

          {/* Input condicional baseado no método escolhido */}
          {paymentMethod === "multicaixa" && (
            <div className="space-y-2 pt-4">
              <Label htmlFor="multicaixa-number" className="text-foreground font-semibold">
                Número Multicaixa Express
              </Label>
              <Input
                id="multicaixa-number"
                type="text"
                placeholder="9 dígitos"
                value={multicaixaNumber}
                onChange={handleMulticaixaChange}
                className="h-14 text-lg rounded-2xl"
                maxLength={9}
              />
              <p className="text-xs text-muted-foreground">
                Digite os 9 dígitos do seu número
              </p>
            </div>
          )}

          {paymentMethod === "bank" && (
            <div className="space-y-2 pt-4">
              <Label htmlFor="iban" className="text-foreground font-semibold">
                IBAN (21 dígitos)
              </Label>
              <Input
                id="iban"
                type="text"
                placeholder="00000000000000000000"
                value={iban}
                onChange={handleIbanChange}
                className="h-14 text-lg rounded-2xl font-mono"
                maxLength={21}
              />
              <p className="text-xs text-muted-foreground">
                Digite o IBAN começando com 00 (21 dígitos no total)
              </p>
            </div>
          )}
        </div>

        {/* Botão de sacar */}
        <Button
          onClick={handleWithdraw}
          disabled={
            !paymentMethod ||
            (paymentMethod === "bank" && iban.length !== 21) ||
            (paymentMethod === "multicaixa" && multicaixaNumber.length !== 9)
          }
          className="w-full h-16 text-xl font-bold bg-gradient-button hover:scale-105 transition-transform duration-300 shadow-glow rounded-2xl"
        >
          Sacar Agora
        </Button>

        <Button
          onClick={() => navigate("/")}
          variant="outline"
          className="w-full h-12 text-base rounded-2xl border-2 border-card text-card hover:bg-card/10"
        >
          Voltar ao Início
        </Button>
      </div>
    </div>
  );
};

export default Withdrawal;
