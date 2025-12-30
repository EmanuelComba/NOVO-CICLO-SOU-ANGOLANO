import { useEffect, useState, useRef, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { QuizProgress } from "@/components/QuizProgress";
import { QuestionCard } from "@/components/QuestionCard";
import { SuccessDialog } from "@/components/SuccessDialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { mainQuestions, shuffleQuestions, getRandomExtraQuestion, Question } from "@/data/questions";
import { Loader2 } from "lucide-react";
import anselmoRalphImg from "@/assets/anselmo-ralph.jpeg";
import luandaCityImg from "@/assets/luanda-city.jpeg";
import argentinaAngolaImg from "@/assets/argentina-angola-match.jpg";
import saraCucaImg from "@/assets/sara-cuca.jpg";
import flySquadImg from "@/assets/fly-squad.jpg";

const Quiz = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sessionId } = location.state || {};

  const [playerName, setPlayerName] = useState<string>("");
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [totalEarned, setTotalEarned] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const correctSoundRef = useRef<HTMLAudioElement | null>(null);
  const wrongSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const loadSession = async () => {
      if (!sessionId) {
        navigate("/nome");
        return;
      }

      try {
        // Buscar dados da sessão do banco
        const { data: session, error } = await supabase
          .from("game_sessions")
          .select("*, players(name)")
          .eq("id", sessionId)
          .single();

        if (error || !session) {
          toast.error("Sessão inválida");
          navigate("/nome");
          return;
        }

        // Validar que sessão não foi completada
        if (session.completed) {
          toast.error("Esta sessão já foi completada");
          navigate("/");
          return;
        }

        setPlayerName(session.players.name);
        setTotalEarned(session.total_earned);
        setCurrentQuestionIndex(session.current_question - 1);
      } catch (error) {
        navigate("/nome");
        return;
      } finally {
        setIsLoading(false);
      }
    };

    loadSession();

    // Embaralhar apenas as 10 perguntas principais na primeira carga
    setShuffledQuestions(shuffleQuestions(mainQuestions));

    // Inicializar sons apenas uma vez com volume reduzido
    if (!correctSoundRef.current) {
      correctSoundRef.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3");
      correctSoundRef.current.volume = 0.3;
      correctSoundRef.current.preload = "none";
    }

    if (!wrongSoundRef.current) {
      wrongSoundRef.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3");
      wrongSoundRef.current.volume = 0.3;
      wrongSoundRef.current.preload = "none";
    }
  }, [sessionId, navigate]);

  // Função para obter a imagem correta
  const getQuestionImage = (imageName?: string) => {
    if (!imageName) return undefined;
    if (imageName === "anselmo-ralph") return anselmoRalphImg;
    if (imageName === "luanda-city") return luandaCityImg;
    if (imageName === "argentina-angola-match") return argentinaAngolaImg;
    if (imageName === "sara-cuca") return saraCucaImg;
    if (imageName === "fly-squad") return flySquadImg;
    return undefined;
  };

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  const handleTimeOut = useCallback(() => {
    if (!currentQuestion) return;
    // Trocar para próxima pergunta aleatória das extras
    const extraQuestion = getRandomExtraQuestion(currentQuestion.id);
    const updatedQuestions = [...shuffledQuestions];
    updatedQuestions[currentQuestionIndex] = extraQuestion;
    setShuffledQuestions(updatedQuestions);
    setSelectedOption(null);
    setIsAnswered(false);
    setTimeLeft(15);
    toast.error("Tempo esgotado! Nova pergunta carregada.");
  }, [currentQuestion, shuffledQuestions, currentQuestionIndex]);

  // Countdown timer
  useEffect(() => {
    if (isAnswered) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Tempo esgotado - pular para próxima pergunta
          handleTimeOut();
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, isAnswered, handleTimeOut]);

  // Reset timer quando trocar de pergunta
  useEffect(() => {
    setTimeLeft(15);
  }, [currentQuestionIndex]);

  const handleAnswer = async (optionIndex: number) => {
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    
    const isCorrect = optionIndex === currentQuestion.correctAnswer;
    
    // Tocar som apropriado
    if (isCorrect) {
      correctSoundRef.current?.play();
      
      // Atualizar banco de dados
      setIsLoading(true);
      const newTotal = totalEarned + currentQuestion.value;
      
      try {
        const { error } = await supabase
          .from("game_sessions")
          .update({
            current_question: currentQuestionIndex + 1,
            total_earned: newTotal,
          })
          .eq("id", sessionId);

        if (error) throw error;
        
        setTotalEarned(newTotal);
        setShowSuccessDialog(true);
      } catch (error: any) {
        toast.error("Erro ao processar resposta. Tente novamente.");
      } finally {
        setIsLoading(false);
      }
    } else {
      wrongSoundRef.current?.play();
      
      // Mostrar resposta correta por 3 segundos e depois avançar
      setTimeout(() => {
        const extraQuestion = getRandomExtraQuestion(currentQuestion.id);
        const updatedQuestions = [...shuffledQuestions];
        updatedQuestions[currentQuestionIndex] = extraQuestion;
        setShuffledQuestions(updatedQuestions);
        setSelectedOption(null);
        setIsAnswered(false);
        setTimeLeft(15);
      }, 3000);
    }
  };


  const handleContinue = async () => {
    setShowSuccessDialog(false);
    
    // Verificar se completou todas as perguntas
    if (currentQuestionIndex === shuffledQuestions.length - 1) {
      // Marcar como completo
      const { error } = await supabase
        .from("game_sessions")
        .update({ completed: true })
        .eq("id", sessionId);

      if (error) {
        toast.error("Erro ao completar sessão");
        return;
      }

      navigate("/parabens", { 
        state: { 
          sessionId 
        } 
      });
      return;
    }

    // Próxima pergunta
    setCurrentQuestionIndex(prev => prev + 1);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-angola flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-card animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-angola flex flex-col p-4 md:p-6 pb-safe">
      <div className="w-full max-w-2xl mx-auto space-y-4 flex-1 flex flex-col min-h-0">
        {/* Header com progresso - fixo no topo */}
        <div className="flex-shrink-0">
          <QuizProgress
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={shuffledQuestions.length}
            playerName={playerName}
            totalEarned={totalEarned}
          />
        </div>

        {/* Countdown Timer - compacto */}
        <div className="flex-shrink-0 bg-card/10 backdrop-blur-sm rounded-xl p-3 text-center border border-secondary/30">
          <p className="text-xs text-card/80 mb-1">⏱️ Tempo restante</p>
          <p className={`text-2xl md:text-3xl font-bold ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-secondary'}`}>
            {timeLeft}s
          </p>
        </div>

        {/* Pergunta - área scrollável */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          <QuestionCard
            question={currentQuestion.question}
            options={currentQuestion.options}
            onAnswer={handleAnswer}
            isAnswered={isAnswered}
            selectedOption={selectedOption}
            correctAnswer={currentQuestion.correctAnswer}
            image={getQuestionImage(currentQuestion.image)}
            totalEarned={totalEarned}
          />
        </div>

        {/* Valor da pergunta - fixo no fundo */}
        <div className="flex-shrink-0 bg-secondary/20 rounded-xl p-3 text-center border border-secondary/40">
          <p className="text-card/80 text-xs md:text-sm font-medium">💎 Valor desta pergunta:</p>
          <p className="text-secondary text-xl md:text-2xl font-black">
            {currentQuestion.value.toLocaleString('pt-AO')} Kz
          </p>
        </div>
      </div>

      {/* Dialog de sucesso */}
      <SuccessDialog 
        open={showSuccessDialog} 
        onContinue={handleContinue} 
        totalEarned={totalEarned}
      />
    </div>
  );
};

export default Quiz;