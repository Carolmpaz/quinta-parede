'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { UserAnswers } from '@/lib/movieMatcher';

const questions = [
  {
    id: 1,
    question: 'Como você está se sentindo agora?',
    options: [
      'Cansado',
      'Energético',
      'Ansioso',
      'Curioso',
      'Melancólico',
      'Inquieto',
      'Não sei dizer'
    ],
    key: 'mood' as keyof UserAnswers
  },
  {
    id: 2,
    question: 'Como quer se sentir depois do filme?',
    options: [
      'Inspirado',
      'Em paz',
      'Com adrenalina',
      'Em outro mundo',
      'Com o coração quentinho',
      'Desafiado',
      'Apenas quero me entreter'
    ],
    key: 'feeling' as keyof UserAnswers
  },
  {
    id: 3,
    question: 'O que você NÃO quer ver hoje?',
    options: [
      'Nada triste',
      'Nada longo',
      'Nada que exija atenção',
      'Nada violento',
      'Nada romântico',
      'Nada de terror',
      'Dispenso filmes antigos',
      'Tanto faz'
    ],
    key: 'avoid' as keyof UserAnswers,
    multiple: true
  },
  {
    id: 4,
    question: 'Qual vibe geral você quer?',
    options: [
      'Leve',
      'Profundo',
      'Divertido',
      'Visualmente marcante',
      'Clássico',
      'O que todo mundo deveria ver',
      'Surpreenda-me'
    ],
    key: 'vibe' as keyof UserAnswers
  }
];

export default function QuestionsPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});

  const handleAnswer = (option: string) => {
    const question = questions[currentQuestion];
    
    if (question.multiple) {
      const currentAvoid = (answers.avoid || []) as string[];
      if (currentAvoid.includes(option)) {
        setAnswers({
          ...answers,
          avoid: currentAvoid.filter(a => a !== option)
        });
      } else {
        setAnswers({
          ...answers,
          avoid: [...currentAvoid, option]
        });
      }
    } else {
      setAnswers({
        ...answers,
        [question.key]: option
      });
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Salvar respostas e ir para resultado
      const params = new URLSearchParams();
      Object.entries(answers).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          params.append(key, value.join(','));
        } else {
          params.append(key, value || '');
        }
      });
      router.push(`/result?${params.toString()}`);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      router.push('/');
    }
  };

  const currentQ = questions[currentQuestion];
  const isMultiple = currentQ.multiple;
  const selectedAnswers = isMultiple 
    ? (answers.avoid || []) as string[]
    : answers[currentQ.key];

  return (
    <main className="min-h-screen projector-bg flex items-center justify-center px-6 py-12">
      <div className="max-w-4xl w-full">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <p className="text-cinema-warm-white/40 text-sm mb-2">
            Pergunta {currentQuestion + 1} de {questions.length}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-8 text-shadow-cinema">
            {currentQ.question}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
          >
            {currentQ.options.map((option, index) => {
              const isSelected = isMultiple
                ? (selectedAnswers as string[]).includes(option)
                : selectedAnswers === option;

              return (
                <motion.button
                  key={option}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(option)}
                  className={`
                    px-6 py-4 text-left border transition-all duration-300
                    ${isSelected
                      ? 'bg-cinema-gold/20 border-cinema-gold/50 text-cinema-gold'
                      : 'bg-cinema-graphite/50 border-cinema-warm-white/10 text-cinema-warm-white/80 hover:border-cinema-warm-white/30 hover:bg-cinema-graphite/70'
                    }
                  `}
                >
                  {option}
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between items-center mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBack}
            className="px-6 py-3 border border-cinema-warm-white/20 text-cinema-warm-white/60 hover:border-cinema-warm-white/40 hover:text-cinema-warm-white transition-all duration-300"
          >
            Rebobinar
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            disabled={!selectedAnswers || (Array.isArray(selectedAnswers) && selectedAnswers.length === 0)}
            className={`
              px-8 py-3 border transition-all duration-300
              ${selectedAnswers && (!Array.isArray(selectedAnswers) || selectedAnswers.length > 0)
                ? 'bg-cinema-gold/10 border-cinema-gold/30 text-cinema-gold hover:bg-cinema-gold/20 hover:border-cinema-gold/50'
                : 'bg-cinema-graphite/30 border-cinema-warm-white/10 text-cinema-warm-white/30 cursor-not-allowed'
              }
            `}
          >
            Próximo rolo
          </motion.button>
        </div>

        <p className="text-center mt-12 text-sm text-cinema-warm-white/40 italic">
          Vamos decupar seu humor e achar o filme perfeito.
        </p>
      </div>
    </main>
  );
}


