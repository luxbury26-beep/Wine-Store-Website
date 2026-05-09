import { Product, Event } from './types';

export const IMAGES = {
  HERO: '/src/assets/images/hero_wine_cellar_1778344960106.png',
  RED_WINE: '/src/assets/images/red_wine_pour_1778344975914.png',
  WHITE_WINE: '/src/assets/images/white_wine_chilled_1778344989907.png',
  CHAMPAGNE: '/src/assets/images/champagne_celeberation_1778345005545.png',
  STAFF_PICKS: '/src/assets/images/staff_picks_sommelier_1778345022018.png'
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cabernet Sauvignon',
    producer: 'Stags Leap District',
    region: 'Napa Valley, CA',
    vintage: '2019',
    price: 125,
    type: 'Red',
    description: 'A bold, structure-driven red with notes of dark plum, tobacco, and cocoa.',
    image: 'https://images.unsplash.com/photo-1553456533-3f48d01262c9?auto=format&fit=crop&q=80&w=600',
    staffPick: true
  },
  {
    id: '2',
    name: 'Les Charmes Chardonnay',
    producer: 'Domaine de la Garenne',
    region: 'Burgundy, France',
    vintage: '2021',
    price: 85,
    type: 'White',
    description: 'Elegant and crisp with bright citrus and a subtle mineral finish.',
    image: 'https://images.unsplash.com/photo-1584916201218-f3ce4c7cd25d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '3',
    name: 'Brut Réserve',
    producer: 'Charles Heidsieck',
    region: 'Champagne, France',
    vintage: 'NV',
    price: 65,
    type: 'Sparkling',
    description: 'A complex and generous champagne with deep toasted notes and fine bubbles.',
    image: 'https://images.unsplash.com/photo-1594498653385-d5172b532c00?auto=format&fit=crop&q=80&w=600',
    staffPick: true
  },
  {
    id: '4',
    name: 'Barolo Bussia',
    producer: 'Prunotto',
    region: 'Piedmont, Italy',
    vintage: '2017',
    price: 110,
    type: 'Red',
    description: 'Velvety tannins with aromas of violet and spice. A true icon of the Langhe.',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '5',
    name: 'Sancerre Vieilles Vignes',
    producer: 'Domaine Hubert Brochard',
    region: 'Loire Valley, France',
    vintage: '2022',
    price: 48,
    type: 'White',
    description: 'Classic Sauvignon Blanc from old vines, offering flinty minerality and lime zest.',
    image: 'https://images.unsplash.com/photo-1566348425535-309d784d7285?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '6',
    name: 'Whispering Angel',
    producer: 'Caves d\'Esclans',
    region: 'Provence, France',
    vintage: '2023',
    price: 32,
    type: 'Rosé',
    description: 'The world\'s most popular rosé. Pale, dry, and incredibly refreshing.',
    image: 'https://images.unsplash.com/photo-1558001373-7b93ee98faa7?auto=format&fit=crop&q=80&w=600',
  }
];

export const EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Tour de France: Burgundy Masterclass',
    date: 'May 24, 2026',
    time: '7:00 PM',
    price: 150,
    description: 'An intimate tasting of six Premier Cru Burgundies led by Master Sommelier Julian Thorne.'
  },
  {
    id: 'e2',
    title: 'Napa Valley Icons: A Decade of Cabernet',
    date: 'June 12, 2026',
    time: '6:30 PM',
    price: 225,
    description: 'A retrospective tasting of library releases from some of Napa\'s most storied estates.'
  }
];
