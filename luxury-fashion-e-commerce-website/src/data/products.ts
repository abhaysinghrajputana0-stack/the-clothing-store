export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  hoverImage: string;
  isNew?: boolean;
  isSale?: boolean;
  colors: string[];
  sizes: string[];
  description: string;
  material: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Archaic Structure Blazer',
    brand: 'AETERNA ATELIER',
    category: 'Outerwear',
    price: 2450,
    rating: 5,
    reviews: 48,
    image: '/images/product-blazer.jpg',
    hoverImage: '/images/product-coat.jpg',
    isNew: true,
    colors: ['#1a1a1a', '#8a8a8a', '#2c2c2c'],
    sizes: ['44', '46', '48', '50'],
    description: 'An architectural masterpiece in structured wool. The Archaic Structure Blazer commands the room without saying a word. Precision-cut with raw-edge detailing and oversized silhouette.',
    material: '98% Virgin Wool, 2% Cashmere. Dry Clean Only. Made in Italy.',
    badge: 'NEW'
  },
  {
    id: 'p2',
    name: 'Monolith Overcoat',
    brand: 'AETERNA ATELIER',
    category: 'Outerwear',
    price: 3400,
    originalPrice: 4200,
    discount: 19,
    rating: 5,
    reviews: 32,
    image: '/images/product-coat.jpg',
    hoverImage: '/images/product-blazer.jpg',
    isSale: true,
    colors: ['#1a1a1a', '#4a4a4a'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'The Monolith Overcoat is a definitive study of form and function. Double-breasted construction with architectural shoulder padding creates a silhouette of unparalleled authority.',
    material: '100% Cashmere. Dry Clean Only. Made in Italy.',
    badge: 'SALE'
  },
  {
    id: 'p3',
    name: 'Fluid Drape Trousers',
    brand: 'AETERNA',
    category: 'Bottoms',
    price: 1100,
    rating: 4,
    reviews: 67,
    image: '/images/collection-accessories.jpg',
    hoverImage: '/images/product-blazer.jpg',
    colors: ['#1a1a1a', '#c8c8c8', '#6b5c45'],
    sizes: ['44', '46', '48', '50', '52'],
    description: 'Wide-leg silhouette with fluid drape in lightweight crepe. The Fluid Drape Trousers move with architectural intention.',
    material: '100% Acetate Crepe. Hand Wash Cold. Made in Japan.',
  },
  {
    id: 'p4',
    name: 'Vector Leather Boots',
    brand: 'AETERNA FOOTWEAR',
    category: 'Footwear',
    price: 880,
    rating: 5,
    reviews: 29,
    image: '/images/collection-streetwear.jpg',
    hoverImage: '/images/product-coat.jpg',
    isNew: true,
    colors: ['#1a1a1a', '#4a3728'],
    sizes: ['40', '41', '42', '43', '44', '45'],
    description: 'Angular construction in full-grain leather. The Vector Boot references industrial architecture through its geometric toe box and stacked heel.',
    material: '100% Full-Grain Calf Leather. Leather insole. Made in Portugal.',
    badge: 'NEW'
  },
  {
    id: 'p5',
    name: 'Facet Silver Ring',
    brand: 'AETERNA JEWELRY',
    category: 'Jewelry',
    price: 350,
    rating: 5,
    reviews: 91,
    image: '/images/collection-accessories.jpg',
    hoverImage: '/images/collection-accessories.jpg',
    colors: ['#c0c0c0', '#b8964e'],
    sizes: ['48', '50', '52', '54', '56', '58'],
    description: 'Geometric faceted form in 925 sterling silver. Architectural precision meets wearable sculpture.',
    material: '925 Sterling Silver. Each piece individually numbered.',
  },
  {
    id: 'p6',
    name: 'Pleated Organza Shell',
    brand: 'AETERNA',
    category: 'Tops',
    price: 680,
    rating: 4,
    reviews: 44,
    image: '/images/brand-story.jpg',
    hoverImage: '/images/collection-streetwear.jpg',
    colors: ['#f5f0e8', '#1a1a1a', '#c8c8c8'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Sheer luxury in micro-pleated organza. The Pleated Shell captures light with every movement, creating a luminous architectural effect.',
    material: '100% Silk Organza. Dry Clean Only. Made in Italy.',
  }
];

export const collections = [
  { id: 'c1', name: 'Streetwear', subtitle: 'Structured urban essentials', image: '/images/collection-streetwear.jpg', count: 24 },
  { id: 'c2', name: 'Luxury Essentials', subtitle: 'Timeless wardrobe foundations', image: '/images/product-coat.jpg', count: 36 },
  { id: 'c3', name: 'Accessories', subtitle: 'Architectural adornments', image: '/images/collection-accessories.jpg', count: 18 },
];

export const testimonials = [
  {
    id: 't1',
    text: '"The silhouette is unlike anything else in my wardrobe. A true architectural masterpiece that commands the room without saying a word."',
    author: 'Elara Vance',
    title: 'Fashion Editor',
    rating: 5
  },
  {
    id: 't2',
    text: '"AETERNA continues to redefine modern tailoring. The Archaic Blazer\'s material feel is exceptionally premium. Worth every cent."',
    author: 'Julian Kross',
    title: 'Creative Director',
    rating: 5
  },
  {
    id: 't3',
    text: '"Impeccable. The delivery was as premium as the piece itself. It\'s rare to find a brand that delivers on this level of detail."',
    author: 'Sophia M.',
    title: 'Collector',
    rating: 5
  },
  {
    id: 't4',
    text: '"I\'ve purchased from all the major houses. AETERNA stands alone in its commitment to silhouette and material integrity."',
    author: 'Marcus Webb',
    title: 'Architect & Collector',
    rating: 5
  },
  {
    id: 't5',
    text: '"The Monolith Overcoat is a wearable sculpture. The weight, the drape, the precision — it exceeds everything I expected."',
    author: 'Isabelle Laurent',
    title: 'Art Curator',
    rating: 5
  }
];

export const cartItems = [
  {
    id: 'p1',
    name: 'Monolith Overcoat',
    size: 'XL',
    color: 'Noir',
    price: 3400,
    quantity: 1,
    image: '/images/product-coat.jpg'
  },
  {
    id: 'p4',
    name: 'Stratum Boots',
    size: '44',
    color: 'Noir',
    price: 1250,
    quantity: 1,
    image: '/images/collection-streetwear.jpg'
  }
];
