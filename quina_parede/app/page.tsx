'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen projector-bg flex items-center justify-center relative overflow-hidden">
      {/* Efeito de projeção de fundo */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-cinema-gold/5 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 projector-flicker"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6 max-w-3xl"
      >
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl font-bold mb-6 text-shadow-cinema"
        >
          Rompa a indecisão.
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl text-cinema-warm-white/80 mb-4 font-light"
        >
          A 5º Parede começa aqui.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-base md:text-lg text-cinema-warm-white/60 mb-12 font-light"
        >
          Zero excesso. Uma recomendação certeira por vez.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => router.push('/questions')}
          className="px-8 py-4 bg-cinema-gold/10 border border-cinema-gold/30 text-cinema-gold font-medium text-lg tracking-wide hover:bg-cinema-gold/20 hover:border-cinema-gold/50 transition-all duration-300 backdrop-blur-sm"
        >
          Iniciar a Sessão de Hoje
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 text-sm text-cinema-warm-white/40 italic"
        >
          Porque escolher não deveria ser mais difícil do que assistir.
        </motion.p>
      </motion.div>
    </main>
  );
}


