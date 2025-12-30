import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, PartyPopper } from "lucide-react";

interface SuccessDialogProps {
  open: boolean;
  onContinue: () => void;
  totalEarned: number;
}

export const SuccessDialog = ({ open, onContinue, totalEarned }: SuccessDialogProps) => {

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4 gap-3">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
            <PartyPopper className="w-12 h-12 text-secondary" />
          </div>
          <DialogTitle className="text-center text-2xl font-bold">
            Respondida com Sucesso!
          </DialogTitle>
        </DialogHeader>
        
        <div className="bg-secondary/10 rounded-2xl p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">Total Acumulado:</p>
          <p className="text-3xl font-black text-secondary">
            {totalEarned.toLocaleString('pt-AO')} Kz
          </p>
        </div>

        <div className="flex justify-center pt-4">
          <Button
            onClick={onContinue}
            className="w-full h-14 text-lg font-bold bg-gradient-button hover:scale-105 transition-transform duration-300 shadow-glow rounded-2xl"
          >
            Continuar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
