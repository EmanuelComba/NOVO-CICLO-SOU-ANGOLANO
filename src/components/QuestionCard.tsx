import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: string;
  options: string[];
  onAnswer: (optionIndex: number) => void;
  isAnswered: boolean;
  selectedOption: number | null;
  correctAnswer: number;
  image?: string;
  totalEarned?: number;
}

export const QuestionCard = ({ 
  question, 
  options, 
  onAnswer, 
  isAnswered,
  selectedOption,
  correctAnswer,
  image,
  totalEarned
}: QuestionCardProps) => {
  const labels = ["A", "B", "C", "D"];

  return (
    <div className="w-full space-y-6">
      {/* Question Card */}
      <div className="bg-card rounded-3xl p-8 shadow-strong border-4 border-secondary">
        {image && (
          <div className="mb-6 rounded-xl overflow-hidden border-4 border-secondary shadow-elegant">
            <img 
              src={image} 
              alt="Pergunta" 
              className="w-full h-auto object-contain"
            />
          </div>
        )}
        <p className="text-lg font-bold text-center text-foreground leading-relaxed">
          {question}
        </p>
      </div>

      {/* Valor acumulado */}
      {totalEarned !== undefined && (
        <div className="bg-gradient-button rounded-2xl p-4 text-center shadow-glow border-2 border-secondary">
          <p className="text-xs md:text-sm font-bold text-foreground mb-1">💰 TOTAL ACUMULADO 💰</p>
          <p className="text-3xl md:text-5xl font-black text-primary drop-shadow-lg">
            {totalEarned.toLocaleString('pt-AO')} Kz
          </p>
        </div>
      )}

      {/* Options */}
      <div className="space-y-3">
        {options.map((option, index) => {
          const isSelected = selectedOption === index;
          const isCorrect = index === correctAnswer;
          const showResult = isAnswered;
          const showCorrectAnswer = isAnswered && !isSelected && isCorrect;

          return (
            <button
              key={index}
              onClick={() => !isAnswered && onAnswer(index)}
              disabled={isAnswered}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300",
                "border-2 bg-card hover:scale-[1.02] active:scale-[0.98]",
                !isAnswered && "hover:border-secondary cursor-pointer",
                isAnswered && "cursor-default",
                showResult && isSelected && isCorrect && "bg-success border-success",
                showResult && isSelected && !isCorrect && "bg-destructive border-destructive",
                showCorrectAnswer && "bg-success/20 border-success",
                !showResult && "border-border"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg shrink-0",
                "transition-colors duration-300",
                showResult && isSelected && isCorrect && "bg-success text-success-foreground",
                showResult && isSelected && !isCorrect && "bg-destructive text-destructive-foreground",
                showCorrectAnswer && "bg-success text-success-foreground",
                !showResult && "bg-gradient-button text-secondary-foreground"
              )}>
                {labels[index]}
              </div>
              <span className={cn(
                "flex-1 text-left font-semibold transition-colors duration-300",
                showResult && isSelected && isCorrect && "text-success-foreground",
                showResult && isSelected && !isCorrect && "text-destructive-foreground",
                showCorrectAnswer && "text-success",
                !showResult && "text-foreground"
              )}>
                {option}
              </span>
              {showResult && (isSelected || showCorrectAnswer) && (
                <div className="shrink-0">
                  {isSelected && isCorrect && <Check className="w-6 h-6 text-success-foreground" />}
                  {isSelected && !isCorrect && <X className="w-6 h-6 text-destructive-foreground" />}
                  {showCorrectAnswer && <Check className="w-6 h-6 text-success" />}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};