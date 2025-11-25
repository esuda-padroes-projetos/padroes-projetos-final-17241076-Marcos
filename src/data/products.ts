import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Smartphone X200 Pro',
    price: 1299.90,
    image: 'https://images.unsplash.com/photo-1520088096110-20308c23a3cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'eletronicos',
    description: 'Smartphone topo de linha com câmera tripla 108MP, tela AMOLED 6.7" 120Hz, processador octa-core e bateria de longa duração.',
    stock: 15,
    rating: 4.8,
    reviews: 342,
    images: [
      'https://images.unsplash.com/photo-1520088096110-20308c23a3cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    id: 2,
    name: 'Fone Bluetooth Premium',
    price: 199.90,
    image: 'https://images.unsplash.com/photo-1628329567705-f8f7150c3cff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'eletronicos',
    description: 'Fones wireless com cancelamento de ruído ativo, áudio Hi-Fi, bateria 30h e estojo de recarga rápida.',
    stock: 45,
    rating: 4.6,
    reviews: 218,
    images: [
      'https://images.unsplash.com/photo-1628329567705-f8f7150c3cff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    id: 3,
    name: 'Notebook Slim Ultra',
    price: 3499.00,
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'eletronicos',
    description: 'Notebook ultrafino com Intel i7, 16GB RAM, SSD 512GB, tela Full HD 15.6" e design premium em alumínio.',
    stock: 8,
    rating: 4.9,
    reviews: 156,
    images: [
      'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    id: 4,
    name: 'Câmera Digital Pro 4K',
    price: 2199.00,
    image: 'https://images.unsplash.com/photo-1751107996077-aee030806ca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'eletronicos',
    description: 'Câmera profissional mirrorless 24MP, vídeo 4K 60fps, estabilização de 5 eixos e lentes intercambiáveis.',
    stock: 12,
    rating: 4.7,
    reviews: 89,
    images: [
      'https://images.unsplash.com/photo-1751107996077-aee030806ca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    id: 5,
    name: 'Relógio Smart Fit Pro',
    price: 499.90,
    image: 'https://images.unsplash.com/photo-1532435109783-fdb8a2be0baa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'eletronicos',
    description: 'Smartwatch com monitor cardíaco, GPS, 50+ modos esportivos, resistente à água e bateria de 7 dias.',
    stock: 30,
    rating: 4.5,
    reviews: 421,
    images: [
      'https://images.unsplash.com/photo-1532435109783-fdb8a2be0baa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    id: 6,
    name: 'Teclado Mecânico RGB',
    price: 299.90,
    image: 'https://images.unsplash.com/photo-1705488387173-b3e4890259ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'eletronicos',
    description: 'Teclado gamer mecânico com switches blue, iluminação RGB personalizável, anti-ghosting e repouso para punhos.',
    stock: 22,
    rating: 4.6,
    reviews: 267,
    images: [
      'https://images.unsplash.com/photo-1705488387173-b3e4890259ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    id: 7,
    name: 'Mouse Gamer Precision',
    price: 149.90,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'eletronicos',
    description: 'Mouse gamer com sensor óptico 16.000 DPI, 7 botões programáveis, RGB e design ergonômico.',
    stock: 35,
    rating: 4.4,
    reviews: 189,
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    id: 8,
    name: 'Monitor UltraWide 34"',
    price: 1899.00,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    category: 'eletronicos',
    description: 'Monitor curvo ultrawide 34" QHD, taxa de atualização 144Hz, HDR400 e FreeSync Premium.',
    stock: 7,
    rating: 4.8,
    reviews: 143,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'Todos', icon: 'Grid' },
  { id: 'eletronicos', name: 'Eletrônicos', icon: 'Smartphone' },
  { id: 'moda', name: 'Moda', icon: 'Shirt' },
  { id: 'moveis', name: 'Móveis', icon: 'Sofa' },
  { id: 'esportes', name: 'Esportes', icon: 'Dumbbell' }
];
