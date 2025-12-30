export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  value: number;
  image?: string;
  isExtra?: boolean; // Marca perguntas extras que só aparecem quando houver erro
}

// Sistema de pontuação progressivo totalizando 125.000 Kz
// 10 perguntas principais que o jogador deve responder
export const mainQuestions: Question[] = [
  {
    id: 1,
    question: "Qual foi o resultado do jogo entre Argentina e Angola no dia 14 de novembro de 2025?",
    options: ["Angola 1 x 1 Argentina", "Argentina 2 x 0 Angola", "Angola 2 x 1 Argentina", "Argentina 1 x 0 Angola"],
    correctAnswer: 1,
    value: 5000,
    image: "argentina-angola-match",
  },
  {
    id: 2,
    question: "Qual é a Naturalidade Euclides da Lomba?",
    options: ["Huíla", "Luanda", "Benguela", "Cabinda"],
    correctAnswer: 3,
    value: 7500,
  },
  {
    id: 3,
    question: "Quem fundou a cidade de Luanda?",
    options: ["António Agostinho Neto", "Paulo Jose Dias de Novais", "Diogo Cão", "Paulo Dias de Novais"],
    correctAnswer: 3,
    value: 10000,
  },
  {
    id: 4,
    question: "Onde esta localizado o parque nacional da Cangandala?",
    options: ["Benguela", "Malanje", "Moxico", "Kwanza Norte"],
    correctAnswer: 1,
    value: 12500,
  },
  {
    id: 5,
    question: "Qual é o animal símbolo de Angola?",
    options: ["Leão", "Palanca Negra", "Elefante", "Leopardo"],
    correctAnswer: 1,
    value: 15000,
  },
  {
    id: 6,
    question: "Em que ano Angola conquistou a independência?",
    options: ["1973", "1974", "1975", "1976"],
    correctAnswer: 2,
    value: 17500,
  },
  {
    id: 7,
    question: "Qual é o rio mais extenso de Angola?",
    options: ["Rio Cuanza", "Rio Cunene", "Rio Okavango", "Rio Zambeze"],
    correctAnswer: 0,
    value: 20000,
  },
  {
    id: 8,
    question: "Qual província é conhecida pela Serra da Leba?",
    options: ["Namibe", "Huíla", "Benguela", "Cunene"],
    correctAnswer: 1,
    value: 22500,
  },
  {
    id: 9,
    question: "Qual é o idioma oficial de Angola?",
    options: ["Kimbundu", "Português", "Umbundu", "Kikongo"],
    correctAnswer: 1,
    value: 25000,
  },
  {
    id: 10,
    question: "Quantas províncias tem Angola?",
    options: ["16", "17", "18", "19"],
    correctAnswer: 2,
    value: 30000,
  },
];

// Perguntas extras que só aparecem quando o jogador errar
// Servem para dar variedade e evitar repetição
export const extraQuestions: Question[] = [
  {
    id: 11,
    question: "Quem é este famoso cantor angolano?",
    options: ["C4 Pedro", "Anselmo Ralph", "Matias Damásio", "Yola Semedo"],
    correctAnswer: 1,
    value: 12500,
    image: "anselmo-ralph",
    isExtra: true,
  },
  {
    id: 12,
    question: "Que cidade angolana é esta?",
    options: ["Luanda", "Benguela", "Lobito", "Namibe"],
    correctAnswer: 0,
    value: 15000,
    image: "luanda-city",
    isExtra: true,
  },
  {
    id: 13,
    question: "Qual é o prato típico mais popular de Angola?",
    options: ["Muamba de Galinha", "Calulu", "Feijoada", "Moqueca"],
    correctAnswer: 0,
    value: 10000,
    isExtra: true,
  },
  {
    id: 14,
    question: "Quem foi o primeiro presidente de Angola?",
    options: ["José Eduardo dos Santos", "Agostinho Neto", "Jonas Savimbi", "João Lourenço"],
    correctAnswer: 1,
    value: 18000,
    isExtra: true,
  },
  {
    id: 15,
    question: "Qual é a moeda oficial de Angola?",
    options: ["Rand", "Euro", "Kwanza", "Dólar"],
    correctAnswer: 2,
    value: 8000,
    isExtra: true,
  },
  {
    id: 16,
    question: "Sara Cuca é conhecida por qual conteúdo nas redes sociais?",
    options: ["Culinária angolana", "Moda e lifestyle", "Dança e humor", "Fitness e saúde"],
    correctAnswer: 2,
    value: 11000,
    image: "sara-cuca",
    isExtra: true,
  },
  {
    id: 17,
    question: "O grupo Fly Squad Angola é famoso por criar conteúdo sobre o quê?",
    options: ["Música tradicional", "Comédia e entretenimento", "Documentários", "Desporto"],
    correctAnswer: 1,
    value: 13500,
    image: "fly-squad",
    isExtra: true,
  },
  {
    id: 18,
    question: "Qual é a principal plataforma onde Sara Cuca compartilha seu conteúdo?",
    options: ["YouTube", "Instagram", "TikTok", "Facebook"],
    correctAnswer: 2,
    value: 9500,
    image: "sara-cuca",
    isExtra: true,
  },
  {
    id: 19,
    question: "Fly Squad é conhecido por produzir vídeos em qual formato?",
    options: ["Podcasts longos", "Sketches de comédia curtos", "Lives de gaming", "Tutoriais"],
    correctAnswer: 1,
    value: 14000,
    isExtra: true,
  },
];

// Todas as perguntas combinadas
export const allQuestions: Question[] = [...mainQuestions, ...extraQuestions];

// Função para embaralhar as perguntas
export const shuffleQuestions = (questions: Question[]): Question[] => {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Pegar uma pergunta extra aleatória que não seja a atual
export const getRandomExtraQuestion = (currentQuestionId: number): Question => {
  const available = extraQuestions.filter(q => q.id !== currentQuestionId);
  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
};

// Calcular total acumulado até uma pergunta
export const calculateTotal = (questionIndex: number): number => {
  return mainQuestions.slice(0, questionIndex + 1).reduce((acc, q) => acc + q.value, 0);
};