export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  city: string;
  price: number;
  category: 'convention' | 'expo' | 'concert' | 'competition';
  image: string;
  featured: boolean;
  tags: string[];
}

export const events: Event[] = [
  {
    id: '1',
    title: 'Japan Expo Paris',
    description: 'Le plus grand salon dédié à la culture japonaise en France. Retrouvez vos artistes, créateurs et passionnés de mangas, d\'anime, de jeux vidéo et bien plus encore.',
    date: '2025-07-14',
    time: '10:00 - 19:00',
    location: 'Parc des Expositions',
    city: 'Paris',
    price: 22,
    category: 'expo',
    image: 'https://images.pexels.com/photos/5834/nature-grass-leaf-green.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    featured: true,
    tags: ['manga', 'anime', 'cosplay', 'japon']
  },
  {
    id: '2',
    title: 'Comic Con Lyon',
    description: 'Le rendez-vous incontournable des fans de comics, séries TV, films et jeux vidéo avec des invités de prestige et des animations exclusives.',
    date: '2025-09-22',
    time: '09:30 - 18:00',
    location: 'Eurexpo',
    city: 'Lyon',
    price: 28,
    category: 'convention',
    image: 'https://images.pexels.com/photos/4226122/pexels-photo-4226122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    featured: true,
    tags: ['comics', 'marvel', 'dc', 'cosplay']
  },
  {
    id: '3',
    title: 'Game Fest Bordeaux',
    description: 'Festival de jeux vidéo avec tournois, avant-premières, conférences et rencontres avec des développeurs et des streamers.',
    date: '2025-10-05',
    time: '10:00 - 22:00',
    location: 'Hangar 14',
    city: 'Bordeaux',
    price: 15,
    category: 'competition',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    featured: false,
    tags: ['jeux vidéo', 'esport', 'tournoi', 'gaming']
  },
  {
    id: '4',
    title: 'Manga Summit Marseille',
    description: 'Salon dédié exclusivement aux mangas et à la culture otaku avec ateliers, dédicaces et masterclass.',
    date: '2025-11-12',
    time: '11:00 - 20:00',
    location: 'Dock des Suds',
    city: 'Marseille',
    price: 18,
    category: 'expo',
    image: 'https://images.pexels.com/photos/2229511/pexels-photo-2229511.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    featured: false,
    tags: ['manga', 'anime', 'japon', 'dessin']
  },
  {
    id: '5',
    title: 'Retro Gaming Show Lille',
    description: 'Événement nostalgique dédié aux jeux vidéo rétro avec bornes d\'arcade, consoles vintage et compétitions sur les grands classiques.',
    date: '2025-08-17',
    time: '10:00 - 18:00',
    location: 'Lille Grand Palais',
    city: 'Lille',
    price: 12,
    category: 'expo',
    image: 'https://images.pexels.com/photos/596750/pexels-photo-596750.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    featured: false,
    tags: ['rétro', 'arcade', 'vintage', 'gaming']
  },
  {
    id: '6',
    title: 'K-Pop Live Concert',
    description: 'Concert exceptionnel avec les plus grands groupes de K-Pop du moment pour une soirée unique en France.',
    date: '2025-12-03',
    time: '20:00 - 23:30',
    location: 'AccorHotels Arena',
    city: 'Paris',
    price: 65,
    category: 'concert',
    image: 'https://images.pexels.com/photos/11191162/pexels-photo-11191162.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    featured: true,
    tags: ['k-pop', 'concert', 'musique', 'corée']
  }
];

export const categories = [
  { id: 'all', name: 'Tous' },
  { id: 'convention', name: 'Conventions' },
  { id: 'expo', name: 'Expositions' },
  { id: 'concert', name: 'Concerts' },
  { id: 'competition', name: 'Compétitions' }
];

export const cities = [
  { id: 'all', name: 'Toutes les villes' },
  { id: 'Paris', name: 'Paris' },
  { id: 'Lyon', name: 'Lyon' },
  { id: 'Bordeaux', name: 'Bordeaux' },
  { id: 'Marseille', name: 'Marseille' },
  { id: 'Lille', name: 'Lille' }
];
