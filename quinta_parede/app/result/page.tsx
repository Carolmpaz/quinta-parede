'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { matchMovies, UserAnswers } from '@/lib/movieMatcher';
import { Movie } from '@/data/movies';

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [result, setResult] = useState<{ main: Movie; alternatives: Movie[] } | null>(null);
  const [showAlternatives, setShowAlternatives] = useState(false);

  useEffect(() => {
    const answers: UserAnswers = {
      mood: searchParams.get('mood') || undefined,
      feeling: searchParams.get('feeling') || undefined,
      avoid: searchParams.get('avoid')?.split(',').filter(Boolean) || [],
      vibe: searchParams.get('vibe') || undefined
    };

    const matched = matchMovies(answers);
    setResult(matched);
  }, [searchParams]);

  const handleNewSuggestion = () => {
    const answers: UserAnswers = {
      mood: searchParams.get('mood') || undefined,
      feeling: searchParams.get('feeling') || undefined,
      avoid: searchParams.get('avoid')?.split(',').filter(Boolean) || [],
      vibe: searchParams.get('vibe') || undefined
    };

    const matched = matchMovies(answers);
    setResult(matched);
    setShowAlternatives(false);
  };

  const handleSimilar = () => {
    // Lógica para sugerir parecido - por enquanto, apenas nova sugestão
    handleNewSuggestion();
  };

  if (!result) {
    return (
      <main className="min-h-screen projector-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-cinema-warm-white/60">Carregando sua recomendação...</p>
        </div>
      </main>
    );
  }

  const { main, alternatives } = result;

  return (
    <main className="min-h-screen projector-bg py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-serif text-4xl md:text-5xl mb-4 text-shadow-cinema">
            Sua recomendação
          </h1>
          <p className="text-cinema-warm-white/60 text-lg">
            A recomendação certa no momento certo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-cinema-graphite/30 border border-cinema-warm-white/10 p-8 md:p-12 mb-8"
        >
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="aspect-[2/3] bg-cinema-black border border-cinema-warm-white/10">
              <img
                src={main.poster}
                alt={main.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Crect fill="%231a1a1a" width="400" height="600"/%3E%3Ctext fill="%23f5f3f0" font-family="serif" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E' + main.title + '%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>

            <div>
              <h2 className="font-serif text-3xl md:text-4xl mb-4 text-shadow-cinema">
                {main.title}
              </h2>
              {main.titleOriginal && main.titleOriginal !== main.title && (
                <p className="text-cinema-warm-white/60 text-lg mb-4 italic">
                  {main.titleOriginal}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mb-6">
                {main.genre.map(g => (
                  <span
                    key={g}
                    className="px-3 py-1 bg-cinema-bordeaux/50 border border-cinema-warm-white/10 text-sm"
                  >
                    {g}
                  </span>
                ))}
                <span className="px-3 py-1 bg-cinema-bordeaux/50 border border-cinema-warm-white/10 text-sm">
                  {main.duration} min
                </span>
                <span className="px-3 py-1 bg-cinema-bordeaux/50 border border-cinema-warm-white/10 text-sm">
                  {main.year}
                </span>
              </div>

              <p className="text-cinema-warm-white/80 leading-relaxed mb-8 text-lg">
                {main.synopsis}
              </p>

              <div className="flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSimilar}
                  className="px-6 py-3 bg-cinema-gold/10 border border-cinema-gold/30 text-cinema-gold hover:bg-cinema-gold/20 hover:border-cinema-gold/50 transition-all duration-300"
                >
                  Já assisti — sugerir parecido
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 border border-cinema-warm-white/20 text-cinema-warm-white/80 hover:border-cinema-warm-white/40 hover:text-cinema-warm-white transition-all duration-300"
                >
                  Vou assistir — adicionar à minha lista
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNewSuggestion}
            className="px-6 py-3 border border-cinema-warm-white/20 text-cinema-warm-white/80 hover:border-cinema-warm-white/40 hover:text-cinema-warm-white transition-all duration-300"
          >
            Trocar sugestão
            <span className="block text-xs text-cinema-warm-white/50 mt-1">Rodar outro take</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push('/questions')}
            className="px-6 py-3 border border-cinema-warm-white/20 text-cinema-warm-white/80 hover:border-cinema-warm-white/40 hover:text-cinema-warm-white transition-all duration-300"
          >
            Quero algo diferente
            <span className="block text-xs text-cinema-warm-white/50 mt-1">Mudar o roteiro</span>
          </motion.button>
        </div>

        {!showAlternatives && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAlternatives(true)}
              className="px-6 py-3 border border-cinema-warm-white/10 text-cinema-warm-white/60 hover:border-cinema-warm-white/30 hover:text-cinema-warm-white transition-all duration-300"
            >
              Ver 2 alternativas
            </motion.button>
          </motion.div>
        )}

        {showAlternatives && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <h3 className="font-serif text-2xl mb-6 text-center text-shadow-cinema">
              Alternativas
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {alternatives.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-cinema-graphite/30 border border-cinema-warm-white/10 p-6 cursor-pointer hover:border-cinema-warm-white/30 transition-all duration-300"
                  onClick={() => {
                    setResult({ main: movie, alternatives: [main, ...alternatives.filter(m => m.id !== movie.id)] });
                    setShowAlternatives(false);
                  }}
                >
                  <div className="flex gap-4">
                    <div className="w-24 h-36 bg-cinema-black border border-cinema-warm-white/10 flex-shrink-0">
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="300"%3E%3Crect fill="%231a1a1a" width="200" height="300"/%3E%3Ctext fill="%23f5f3f0" font-family="serif" font-size="16" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E' + movie.title + '%3C/text%3E%3C/svg%3E';
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-serif text-xl mb-2">{movie.title}</h4>
                      <p className="text-cinema-warm-white/60 text-sm mb-3 line-clamp-3">
                        {movie.synopsis}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs text-cinema-warm-white/50">{movie.duration} min</span>
                        <span className="text-xs text-cinema-warm-white/50">•</span>
                        <span className="text-xs text-cinema-warm-white/50">{movie.year}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-cinema-warm-white/40 italic">
            Sem listas infinitas. Só o necessário.
          </p>
        </motion.div>
      </div>
    </main>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen projector-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-cinema-warm-white/60">Carregando sua recomendação...</p>
        </div>
      </main>
    }>
      <ResultContent />
    </Suspense>
  );
}
