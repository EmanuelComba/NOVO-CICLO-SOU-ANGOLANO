import { useEffect, useState } from "react";

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Data final da promoção: 30 de Novembro de 2025, 23:59:59
    const endDate = new Date('2025-11-30T23:59:59').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endDate - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative bg-gradient-to-br from-secondary via-secondary/90 to-secondary/80 rounded-3xl p-8 shadow-2xl border-2 border-secondary-glow overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-glow/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary-glow/20 rounded-full blur-2xl" />
      
      <div className="relative z-10">
        <p className="text-center text-lg md:text-xl font-black text-foreground mb-6 uppercase tracking-wide">
          ⏰ Promoção Termina Em
        </p>
        <div className="grid grid-cols-4 gap-3 md:gap-6">
          <TimeBlock value={timeLeft.days} label="Dias" />
          <TimeBlock value={timeLeft.hours} label="Horas" />
          <TimeBlock value={timeLeft.minutes} label="Min" />
          <TimeBlock value={timeLeft.seconds} label="Seg" />
        </div>
      </div>
    </div>
  );
};

const TimeBlock = ({ value, label }: { value: number; label: string }) => (
  <div className="bg-card/95 backdrop-blur-sm rounded-2xl p-4 text-center shadow-lg border border-secondary-glow/30 hover:scale-105 transition-transform duration-300">
    <div className="text-3xl md:text-5xl font-black text-secondary drop-shadow-lg mb-1">
      {String(value).padStart(2, '0')}
    </div>
    <div className="text-xs md:text-sm font-bold text-muted-foreground uppercase tracking-wider">
      {label}
    </div>
  </div>
);
