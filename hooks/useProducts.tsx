import { useState, useMemo } from 'react';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'doce' | 'salgado';
  serves: number;
  ingredients: string[];
  allergens?: string[];
  available: boolean;
  featured: boolean;
  preparationTime: string;
}

const mockProducts: Product[] = [
  // Bolos Doces
  {
    id: '1',
    name: 'Bolo de Chocolate Gourmet',
    description: 'Delicioso bolo de chocolate com cobertura cremosa e raspas de chocolate belga',
    price: 45.90,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop',
    category: 'doce',
    serves: 8,
    ingredients: ['Chocolate 70%', 'Ovos', 'Farinha de trigo', 'Açúcar', 'Manteiga', 'Cacau em pó'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: true,
    preparationTime: '2 horas'
  },
  {
    id: '2',
    name: 'Bolo Red Velvet',
    description: 'Clássico bolo red velvet com cream cheese e decoração elegante',
    price: 52.90,
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=800&h=600&fit=crop',
    category: 'doce',
    serves: 10,
    ingredients: ['Farinha de trigo', 'Cacau', 'Corante vermelho', 'Cream cheese', 'Açúcar'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: true,
    preparationTime: '3 horas'
  },
  {
    id: '3',
    name: 'Bolo de Cenoura com Brigadeiro',
    description: 'Tradicional bolo de cenoura brasileiro com cobertura de brigadeiro',
    price: 35.90,
    image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800&h=600&fit=crop',
    category: 'doce',
    serves: 8,
    ingredients: ['Cenoura', 'Ovos', 'Farinha de trigo', 'Óleo', 'Chocolate em pó'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: false,
    preparationTime: '2 horas'
  },
  {
    id: '4',
    name: 'Bolo de Morango',
    description: 'Bolo fofo com morangos frescos e chantilly artesanal',
    price: 48.90,
    image: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=800&h=600&fit=crop',
    category: 'doce',
    serves: 8,
    ingredients: ['Morangos frescos', 'Chantilly', 'Farinha de trigo', 'Ovos', 'Açúcar'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: false,
    preparationTime: '2.5 horas'
  },
  {
    id: '5',
    name: 'Bolo de Limão',
    description: 'Refrescante bolo de limão siciliano com cobertura cítrica',
    price: 42.90,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop',
    category: 'doce',
    serves: 8,
    ingredients: ['Limão siciliano', 'Farinha de trigo', 'Ovos', 'Manteiga', 'Açúcar'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: false,
    preparationTime: '2 horas'
  },
  
  // Bolos Salgados
  {
    id: '6',
    name: 'Bolo Salgado de Frango com Catupiry',
    description: 'Saboroso bolo salgado recheado com frango desfiado e catupiry cremoso',
    price: 38.90,
    image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=800&h=600&fit=crop',
    category: 'salgado',
    serves: 6,
    ingredients: ['Frango desfiado', 'Catupiry', 'Farinha de trigo', 'Ovos', 'Temperos'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: true,
    preparationTime: '2.5 horas'
  },
  {
    id: '7',
    name: 'Bolo de Palmito',
    description: 'Delicioso bolo salgado com palmito, azeitonas e queijo',
    price: 34.90,
    image: 'https://images.unsplash.com/photo-1574895149669-28b7b8366e6e?w=800&h=600&fit=crop',
    category: 'salgado',
    serves: 6,
    ingredients: ['Palmito', 'Azeitonas', 'Queijo mussarela', 'Farinha de trigo', 'Ovos'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: false,
    preparationTime: '2 horas'
  },
  {
    id: '8',
    name: 'Bolo de Carne Seca com Queijo',
    description: 'Tradicional bolo mineiro com carne seca desfiada e queijo coalho',
    price: 41.90,
    image: 'https://images.unsplash.com/photo-1619221882004-6b0e16b32355?w=800&h=600&fit=crop',
    category: 'salgado',
    serves: 8,
    ingredients: ['Carne seca', 'Queijo coalho', 'Farinha de trigo', 'Ovos', 'Cheiro verde'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: true,
    preparationTime: '3 horas'
  },
  {
    id: '9',
    name: 'Bolo de Atum',
    description: 'Prático bolo salgado com atum, milho e ervas finas',
    price: 32.90,
    image: 'https://images.unsplash.com/photo-1603729362753-4b45d0d37b6a?w=800&h=600&fit=crop',
    category: 'salgado',
    serves: 6,
    ingredients: ['Atum', 'Milho', 'Ervas finas', 'Farinha de trigo', 'Ovos'],
    allergens: ['Glúten', 'Lactose', 'Ovos', 'Peixe'],
    available: true,
    featured: false,
    preparationTime: '1.5 horas'
  },
  {
    id: '10',
    name: 'Bolo de Legumes',
    description: 'Nutritivo bolo com mix de legumes frescos e queijo parmesão',
    price: 36.90,
    image: 'https://images.unsplash.com/photo-1551326844-4df70f78d0e9?w=800&h=600&fit=crop',
    category: 'salgado',
    serves: 6,
    ingredients: ['Cenoura', 'Abobrinha', 'Brócolis', 'Queijo parmesão', 'Farinha de trigo'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    available: true,
    featured: false,
    preparationTime: '2 horas'
  }
];

export function useProducts() {
  const [products] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);

  const categories = [
    { value: 'doce', label: 'Bolos Doces' },
    { value: 'salgado', label: 'Bolos Salgados' }
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const isAvailable = product.available;

      return matchesSearch && matchesCategory && matchesPrice && isAvailable;
    });
  }, [products, searchTerm, selectedCategory, priceRange]);

  const featuredProducts = useMemo(() => {
    return products.filter(product => product.featured && product.available);
  }, [products]);

  const getProductById = (id: string) => products.find(product => product.id === id);

  return {
    products: filteredProducts,
    allProducts: products,
    featuredProducts,
    categories,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    getProductById
  };
}