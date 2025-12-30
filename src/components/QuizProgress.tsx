import { Progress } from "@/components/ui/progress";

interface QuizProgressProps {
  currentQuestion: number;
  totalQuestions: number;
  playerName: string;
  totalEarned: number;
}

export const QuizProgress = ({ 
  currentQuestion, 
  totalQuestions, 
  playerName,
  totalEarned 
}: QuizProgressProps) => {
  const progress = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="w-full space-y-4">
      {/* Info do jogador e progresso */}
      <div className="bg-card/10 backdrop-blur-sm rounded-xl p-3 border border-secondary/30">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <span className="text-sm">👤</span>
            </div>
            <p className="text-sm font-semibold text-card">{playerName}</p>
          </div>
          <p className="text-sm font-bold text-card">Pergunta {currentQuestion}/{totalQuestions}</p>
        </div>
        <Progress value={progress} className="h-3 bg-card/20" />
      </div>
    </div>
  );
};