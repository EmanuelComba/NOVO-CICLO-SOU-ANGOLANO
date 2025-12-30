import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import testimonialFemale from "@/assets/testimonial-female.jpg";
import testimonialMale1 from "@/assets/testimonial-male-1.jpg";
import testimonialMale2 from "@/assets/testimonial-male-2.jpg";

interface Testimonial {
  name: string;
  location: string;
  amount: string;
  purpose: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Carlos Manuel",
    location: "Luanda",
    amount: "165.000 Kz",
    purpose: "É parede, kkkkkk",
    image: testimonialMale1
  },
  {
    name: "Pedro & Amigos",
    location: "Benguela",
    amount: "165.000 Kz",
    purpose: "Presentes para família, obrigado!",
    image: testimonialMale2
  },
  {
    name: "Ana Costa",
    location: "Huambo",
    amount: "165.000 Kz",
    purpose: "Compras para janeiro...",
    image: testimonialFemale
  }
];

export const Testimonials = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-center text-2xl md:text-3xl font-bold text-card">
        Quem Já Recebeu 🎉
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {testimonials.map((testimonial, index) => (
          <Card 
            key={index}
            className="bg-card/10 backdrop-blur-sm border-2 border-secondary/30 p-4 hover:scale-105 transition-transform duration-300"
          >
            <div className="flex items-start gap-3">
              <img 
                src={testimonial.image} 
                alt={testimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-secondary"
                loading="lazy"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-card">{testimonial.name}</h3>
                  <CheckCircle2 className="w-4 h-4 text-success" />
                </div>
                <p className="text-xs text-card/70 mb-2">{testimonial.location}</p>
                <div className="bg-secondary/20 rounded-lg p-2 border border-secondary/40">
                  <p className="text-lg font-black text-secondary">{testimonial.amount}</p>
                  <p className="text-xs text-card/80">{testimonial.purpose}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
