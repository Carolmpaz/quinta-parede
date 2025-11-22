export interface Movie {
  id: string;
  title: string;
  titleOriginal?: string;
  synopsis: string;
  duration: number;
  genre: string[];
  year: number;
  poster: string;
  mood: string[];
  feeling: string[];
  avoid: string[];
  vibe: string[];
  tags: string[];
}

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Drive',
    titleOriginal: 'Drive',
    synopsis: 'Um motorista de fuga anônimo se envolve com uma vizinha e seu filho, mas quando o marido dela é libertado da prisão, ele se vê em uma situação perigosa.',
    duration: 100,
    genre: ['Crime', 'Drama', 'Thriller'],
    year: 2011,
    poster: 'https://image.tmdb.org/t/p/w500/n4f6kjg8qVqY8kUXSOlzpxKO7xh.jpg',
    mood: ['ansioso', 'inquieto', 'curioso'],
    feeling: ['com adrenalina', 'desafiado'],
    avoid: [],
    vibe: ['visualmente marcante', 'profundo'],
    tags: ['neon', 'noir', 'suspense']
  },
  {
    id: '2',
    title: 'Her',
    titleOriginal: 'Her',
    synopsis: 'Em um futuro próximo, um escritor solitário desenvolve uma relação inesperada com um sistema operacional avançado projetado para atender todas as suas necessidades.',
    duration: 126,
    genre: ['Drama', 'Romance', 'Sci-Fi'],
    year: 2013,
    poster: 'https://image.tmdb.org/t/p/w500/7xu3d5ZzYVqXx7z0Q3QZ3q5K5Y5.jpg',
    mood: ['melancólico', 'curioso'],
    feeling: ['inspirado', 'com o coração quentinho', 'em paz'],
    avoid: ['nada triste'],
    vibe: ['profundo', 'visualmente marcante'],
    tags: ['futurista', 'emocional', 'contemplativo']
  },
  {
    id: '3',
    title: 'Parasita',
    titleOriginal: '기생충',
    synopsis: 'Uma família pobre tenta se infiltrar na vida de uma família rica, mas os planos tomam um rumo inesperado.',
    duration: 132,
    genre: ['Comédia', 'Drama', 'Thriller'],
    year: 2019,
    poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbav3nT.jpg',
    mood: ['curioso', 'ansioso'],
    feeling: ['desafiado', 'inspirado'],
    avoid: ['nada violento'],
    vibe: ['profundo', 'divertido'],
    tags: ['social', 'suspense', 'inteligente']
  },
  {
    id: '4',
    title: 'A Viagem de Chihiro',
    titleOriginal: '千と千尋の神隠し',
    synopsis: 'Uma menina de 10 anos se vê em um mundo mágico onde precisa trabalhar para libertar seus pais transformados em porcos.',
    duration: 125,
    genre: ['Animação', 'Aventura', 'Fantasia'],
    year: 2001,
    poster: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    mood: ['curioso', 'cansado'],
    feeling: ['em outro mundo', 'inspirado', 'com o coração quentinho'],
    avoid: ['nada triste', 'nada violento'],
    vibe: ['visualmente marcante', 'leve'],
    tags: ['mágico', 'onírico', 'tocante']
  },
  {
    id: '5',
    title: 'Blade Runner 2049',
    titleOriginal: 'Blade Runner 2049',
    synopsis: 'Um jovem blade runner descobre um segredo que pode mergulhar a sociedade no caos, levando-o a procurar Rick Deckard, um ex-blade runner desaparecido há 30 anos.',
    duration: 164,
    genre: ['Sci-Fi', 'Thriller', 'Drama'],
    year: 2017,
    poster: 'https://image.tmdb.org/t/p/w500/gajva2L0RWHC50eLiIUbtah4myS.jpg',
    mood: ['curioso', 'inquieto'],
    feeling: ['desafiado', 'em outro mundo'],
    avoid: ['nada longo'],
    vibe: ['visualmente marcante', 'profundo'],
    tags: ['futurista', 'noir', 'filosófico']
  },
  {
    id: '6',
    title: 'Amélie Poulain',
    titleOriginal: 'Le Fabuleux Destin d\'Amélie Poulain',
    synopsis: 'Uma garçonete tímida decide mudar a vida das pessoas ao seu redor para melhor, enquanto luta com sua própria solidão.',
    duration: 122,
    genre: ['Comédia', 'Romance'],
    year: 2001,
    poster: 'https://image.tmdb.org/t/p/w500/s2pt8r8kq3Z8t8q5U0oFvL5x5x5.jpg',
    mood: ['melancólico', 'curioso'],
    feeling: ['com o coração quentinho', 'inspirado', 'em paz'],
    avoid: ['nada triste', 'nada violento'],
    vibe: ['leve', 'divertido', 'visualmente marcante'],
    tags: ['whimsical', 'doce', 'otimista']
  },
  {
    id: '7',
    title: 'Mad Max: Estrada da Fúria',
    titleOriginal: 'Mad Max: Fury Road',
    synopsis: 'Em um mundo pós-apocalíptico, Max se junta a uma guerreira rebelde para escapar de um tirano em uma guerra pela sobrevivência.',
    duration: 120,
    genre: ['Ação', 'Aventura', 'Sci-Fi'],
    year: 2015,
    poster: 'https://image.tmdb.org/t/p/w500/hA2ple9q4lcH1d3q8q4j7hN0z4Q.jpg',
    mood: ['energético', 'ansioso'],
    feeling: ['com adrenalina', 'desafiado'],
    avoid: ['nada violento'],
    vibe: ['visualmente marcante'],
    tags: ['ação', 'intenso', 'épico']
  },
  {
    id: '8',
    title: 'O Poderoso Chefão',
    titleOriginal: 'The Godfather',
    synopsis: 'A saga da família Corleone e sua transformação de uma família de imigrantes em um poderoso império do crime.',
    duration: 175,
    genre: ['Crime', 'Drama'],
    year: 1972,
    poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    mood: ['curioso'],
    feeling: ['desafiado', 'inspirado'],
    avoid: ['nada longo', 'nada violento'],
    vibe: ['clássico', 'profundo', 'o que todo mundo deveria ver'],
    tags: ['épico', 'drama', 'família']
  },
  {
    id: '9',
    title: 'Eternal Sunshine of the Spotless Mind',
    titleOriginal: 'Eternal Sunshine of the Spotless Mind',
    synopsis: 'Um casal passa por um procedimento para apagar memórias dolorosas, mas descobre que o amor pode ser mais forte que a tecnologia.',
    duration: 108,
    genre: ['Drama', 'Romance', 'Sci-Fi'],
    year: 2004,
    poster: 'https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYMcJ4ud00H.jpg',
    mood: ['melancólico', 'curioso'],
    feeling: ['inspirado', 'com o coração quentinho'],
    avoid: ['nada triste'],
    vibe: ['profundo', 'visualmente marcante'],
    tags: ['romântico', 'filosófico', 'único']
  },
  {
    id: '10',
    title: 'Whiplash',
    titleOriginal: 'Whiplash',
    synopsis: 'Um jovem baterista se esforça para alcançar a perfeição sob a tutela de um instrutor rigoroso e abusivo.',
    duration: 107,
    genre: ['Drama', 'Música'],
    year: 2014,
    poster: 'https://image.tmdb.org/t/p/w500/7fn624l5x3M1gcMcHQOCQ3INa3x.jpg',
    mood: ['ansioso', 'energético'],
    feeling: ['com adrenalina', 'desafiado', 'inspirado'],
    avoid: [],
    vibe: ['intenso', 'profundo'],
    tags: ['música', 'tensão', 'obsessão']
  },
  {
    id: '11',
    title: 'Grand Budapest Hotel',
    titleOriginal: 'The Grand Budapest Hotel',
    synopsis: 'As aventuras de Gustave H, um concierge lendário de um famoso hotel europeu, e Zero Moustafa, o garoto de recados que se torna seu amigo mais confiável.',
    duration: 99,
    genre: ['Comédia', 'Drama', 'Aventura'],
    year: 2014,
    poster: 'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
    mood: ['curioso', 'cansado'],
    feeling: ['apenas quero me entreter', 'divertido'],
    avoid: ['nada triste', 'nada violento'],
    vibe: ['leve', 'divertido', 'visualmente marcante'],
    tags: ['whimsical', 'estilizado', 'charmoso']
  },
  {
    id: '12',
    title: 'Arrival',
    titleOriginal: 'Arrival',
    synopsis: 'Uma linguista é recrutada para se comunicar com alienígenas que chegaram à Terra, mas logo descobre que há muito mais em jogo.',
    duration: 116,
    genre: ['Drama', 'Sci-Fi', 'Mistério'],
    year: 2016,
    poster: 'https://image.tmdb.org/t/p/w500/hLudzvGfpi6JlwUnsNhXwKKg4j.jpg',
    mood: ['curioso', 'inquieto'],
    feeling: ['inspirado', 'em outro mundo'],
    avoid: [],
    vibe: ['profundo', 'visualmente marcante'],
    tags: ['filosófico', 'emocional', 'único']
  },
  {
    id: '13',
    title: 'La La Land',
    titleOriginal: 'La La Land',
    synopsis: 'Um pianista de jazz e uma aspirante a atriz se apaixonam enquanto perseguem seus sonhos em Los Angeles.',
    duration: 128,
    genre: ['Comédia', 'Drama', 'Romance', 'Música'],
    year: 2016,
    poster: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
    mood: ['melancólico', 'curioso'],
    feeling: ['com o coração quentinho', 'inspirado'],
    avoid: ['nada triste'],
    vibe: ['leve', 'visualmente marcante'],
    tags: ['musical', 'romântico', 'nostálgico']
  },
  {
    id: '14',
    title: 'Inception',
    titleOriginal: 'Inception',
    synopsis: 'Um ladrão especializado em roubar segredos através da tecnologia de compartilhamento de sonhos recebe uma tarefa aparentemente impossível.',
    duration: 148,
    genre: ['Ação', 'Sci-Fi', 'Thriller'],
    year: 2010,
    poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    mood: ['curioso', 'ansioso'],
    feeling: ['desafiado', 'com adrenalina'],
    avoid: ['nada longo', 'nada que exija atenção'],
    vibe: ['profundo', 'visualmente marcante'],
    tags: ['complexo', 'ação', 'filosófico']
  },
  {
    id: '15',
    title: 'Spirited Away',
    titleOriginal: '千と千尋の神隠し',
    synopsis: 'Durante a mudança de sua família, uma menina de 10 anos depara-se com um mundo mágico governado por deuses, bruxas e espíritos.',
    duration: 125,
    genre: ['Animação', 'Aventura', 'Fantasia'],
    year: 2001,
    poster: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    mood: ['curioso', 'cansado'],
    feeling: ['em outro mundo', 'inspirado'],
    avoid: ['nada triste', 'nada violento'],
    vibe: ['visualmente marcante', 'leve'],
    tags: ['mágico', 'onírico', 'tocante']
  }
];


