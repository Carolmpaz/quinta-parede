import { Movie, movies } from '@/data/movies';

export interface UserAnswers {
  mood?: string;
  feeling?: string;
  avoid?: string[];
  vibe?: string;
}

export function matchMovies(answers: UserAnswers): { main: Movie; alternatives: Movie[] } {
  let scoredMovies = movies.map(movie => ({
    movie,
    score: 0
  }));

  // Score baseado no humor
  if (answers.mood) {
    scoredMovies.forEach(item => {
      if (item.movie.mood.some(m => m.toLowerCase() === answers.mood?.toLowerCase())) {
        item.score += 3;
      }
    });
  }

  // Score baseado no sentimento desejado
  if (answers.feeling) {
    scoredMovies.forEach(item => {
      if (item.movie.feeling.some(f => f.toLowerCase() === answers.feeling?.toLowerCase())) {
        item.score += 4;
      }
    });
  }

  // Penalidade para o que não quer ver
  if (answers.avoid && answers.avoid.length > 0) {
    scoredMovies.forEach(item => {
      answers.avoid?.forEach(avoid => {
        if (avoid.toLowerCase().includes('triste') && item.movie.tags.some(t => t.includes('triste'))) {
          item.score -= 5;
        }
        if (avoid.toLowerCase().includes('longo') && item.movie.duration > 120) {
          item.score -= 3;
        }
        if (avoid.toLowerCase().includes('atenção') && item.movie.tags.some(t => t.includes('complexo'))) {
          item.score -= 2;
        }
        if (avoid.toLowerCase().includes('violento') && item.movie.genre.some(g => g.includes('Ação') || g.includes('Crime'))) {
          item.score -= 4;
        }
        if (avoid.toLowerCase().includes('romântico') && item.movie.genre.some(g => g.includes('Romance'))) {
          item.score -= 3;
        }
        if (avoid.toLowerCase().includes('terror') && item.movie.genre.some(g => g.includes('Terror'))) {
          item.score -= 5;
        }
        if (avoid.toLowerCase().includes('antigos') && item.movie.year < 2000) {
          item.score -= 2;
        }
      });
    });
  }

  // Score baseado na vibe
  if (answers.vibe) {
    scoredMovies.forEach(item => {
      if (item.movie.vibe.some(v => v.toLowerCase() === answers.vibe?.toLowerCase())) {
        item.score += 3;
      }
      if (answers.vibe?.toLowerCase() === 'surpreenda-me') {
        // Filmes únicos ganham pontos
        if (item.movie.tags.some(t => t.includes('único'))) {
          item.score += 2;
        }
      }
    });
  }

  // Ordenar por score
  scoredMovies.sort((a, b) => b.score - a.score);

  // Filtrar filmes com score negativo muito baixo
  scoredMovies = scoredMovies.filter(item => item.score > -5);

  // Se não houver filmes, retornar aleatórios
  if (scoredMovies.length === 0) {
    const shuffled = [...movies].sort(() => 0.5 - Math.random());
    return {
      main: shuffled[0],
      alternatives: shuffled.slice(1, 3)
    };
  }

  const main = scoredMovies[0].movie;
  
  // Pegar alternativas que não sejam o filme principal
  const alternatives = scoredMovies
    .filter(item => item.movie.id !== main.id)
    .slice(0, 2)
    .map(item => item.movie);

  // Se não houver alternativas suficientes, adicionar aleatórios
  while (alternatives.length < 2) {
    const randomMovie = movies[Math.floor(Math.random() * movies.length)];
    if (randomMovie.id !== main.id && !alternatives.find(a => a.id === randomMovie.id)) {
      alternatives.push(randomMovie);
    }
  }

  return { main, alternatives };
}


