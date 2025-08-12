import { useState, useMemo } from 'react';

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: 'hatch' | 'sedan' | 'suv' | 'pickup' | 'coupe' | 'wagon';
  price: {
    min: number;
    max: number;
  };
  image: string;
  specifications: {
    engine: {
      displacement: string;
      power: string;
      torque: string;
      fuel: 'flex' | 'gasoline' | 'diesel' | 'hybrid' | 'electric';
      cylinders: number;
      valves: number;
    };
    performance: {
      acceleration: string;
      topSpeed: string;
      consumption: {
        city: string;
        highway: string;
        combined: string;
      };
    };
    dimensions: {
      length: string;
      width: string;
      height: string;
      wheelbase: string;
      groundClearance: string;
      weight: string;
    };
    capacity: {
      fuelTank: string;
      trunk: string;
      passengers: number;
      doors: number;
    };
    transmission: {
      type: 'manual' | 'automatic' | 'cvt';
      gears: number;
    };
    suspension: {
      front: string;
      rear: string;
    };
    brakes: {
      front: string;
      rear: string;
    };
    wheels: {
      size: string;
      type: string;
    };
  };
  features: {
    safety: string[];
    comfort: string[];
    technology: string[];
    exterior: string[];
  };
}

const mockCars: Car[] = [
  {
    id: '1',
    brand: 'Volkswagen',
    model: 'Polo',
    year: 2024,
    category: 'hatch',
    price: { min: 85000, max: 110000 },
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
    specifications: {
      engine: {
        displacement: '1.0 TSI',
        power: '116 cv @ 5.000 rpm',
        torque: '16,8 kgfm @ 2.000 rpm',
        fuel: 'flex',
        cylinders: 3,
        valves: 12
      },
      performance: {
        acceleration: '10,2s (0-100 km/h)',
        topSpeed: '188 km/h',
        consumption: {
          city: '11,2 km/l',
          highway: '15,8 km/l',
          combined: '13,1 km/l'
        }
      },
      dimensions: {
        length: '4.053 mm',
        width: '1.751 mm',
        height: '1.446 mm',
        wheelbase: '2.564 mm',
        groundClearance: '163 mm',
        weight: '1.180 kg'
      },
      capacity: {
        fuelTank: '45 L',
        trunk: '300 L',
        passengers: 5,
        doors: 4
      },
      transmission: {
        type: 'automatic',
        gears: 6
      },
      suspension: {
        front: 'Independente McPherson',
        rear: 'Semi-independente'
      },
      brakes: {
        front: 'Discos ventilados',
        rear: 'Tambor'
      },
      wheels: {
        size: '195/55 R16',
        type: 'Liga leve'
      }
    },
    features: {
      safety: ['6 airbags', 'ABS', 'ESP', 'Controle de tração', 'ISOFIX'],
      comfort: ['Ar condicionado', 'Direção elétrica', 'Vidros elétricos', 'Travas elétricas'],
      technology: ['Central multimídia', 'Bluetooth', 'USB', 'Carregador por indução'],
      exterior: ['Faróis LED', 'Rodas de liga leve', 'Retrovisores elétricos']
    }
  },
  {
    id: '2',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2024,
    category: 'sedan',
    price: { min: 140000, max: 180000 },
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&h=600&fit=crop',
    specifications: {
      engine: {
        displacement: '2.0 Dynamic Force',
        power: '177 cv @ 6.600 rpm',
        torque: '21,4 kgfm @ 4.400 rpm',
        fuel: 'flex',
        cylinders: 4,
        valves: 16
      },
      performance: {
        acceleration: '8,1s (0-100 km/h)',
        topSpeed: '210 km/h',
        consumption: {
          city: '9,8 km/l',
          highway: '14,2 km/l',
          combined: '11,6 km/l'
        }
      },
      dimensions: {
        length: '4.630 mm',
        width: '1.780 mm',
        height: '1.455 mm',
        wheelbase: '2.700 mm',
        groundClearance: '155 mm',
        weight: '1.385 kg'
      },
      capacity: {
        fuelTank: '50 L',
        trunk: '470 L',
        passengers: 5,
        doors: 4
      },
      transmission: {
        type: 'cvt',
        gears: 0
      },
      suspension: {
        front: 'Independente McPherson',
        rear: 'Independente multilink'
      },
      brakes: {
        front: 'Discos ventilados',
        rear: 'Discos sólidos'
      },
      wheels: {
        size: '225/45 R17',
        type: 'Liga leve'
      }
    },
    features: {
      safety: ['8 airbags', 'Toyota Safety Sense 2.0', 'ABS', 'ESP', 'Controle de tração'],
      comfort: ['Ar condicionado automático', 'Bancos em couro', 'Direção elétrica', 'Piloto automático'],
      technology: ['Central multimídia 9"', 'Android Auto', 'Apple CarPlay', 'Carregador wireless'],
      exterior: ['Faróis LED', 'DRL', 'Rodas 17"', 'Teto solar']
    }
  },
  {
    id: '3',
    brand: 'Honda',
    model: 'HR-V',
    year: 2024,
    category: 'suv',
    price: { min: 125000, max: 165000 },
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop',
    specifications: {
      engine: {
        displacement: '1.5 VTEC Turbo',
        power: '177 cv @ 6.000 rpm',
        torque: '24,5 kgfm @ 1.700 rpm',
        fuel: 'flex',
        cylinders: 4,
        valves: 16
      },
      performance: {
        acceleration: '8,7s (0-100 km/h)',
        topSpeed: '195 km/h',
        consumption: {
          city: '10,5 km/l',
          highway: '13,8 km/l',
          combined: '11,9 km/l'
        }
      },
      dimensions: {
        length: '4.385 mm',
        width: '1.790 mm',
        height: '1.590 mm',
        wheelbase: '2.610 mm',
        groundClearance: '198 mm',
        weight: '1.420 kg'
      },
      capacity: {
        fuelTank: '52 L',
        trunk: '373 L',
        passengers: 5,
        doors: 4
      },
      transmission: {
        type: 'cvt',
        gears: 0
      },
      suspension: {
        front: 'Independente McPherson',
        rear: 'Independente multilink'
      },
      brakes: {
        front: 'Discos ventilados',
        rear: 'Discos sólidos'
      },
      wheels: {
        size: '215/60 R17',
        type: 'Liga leve'
      }
    },
    features: {
      safety: ['6 airbags', 'Honda SENSING', 'ABS', 'ESP', 'Controle de descida'],
      comfort: ['Ar condicionado automático', 'Bancos de couro', 'Direção elétrica', 'Câmera de ré'],
      technology: ['Central multimídia 8"', 'Android Auto', 'Apple CarPlay', 'Honda CONNECT'],
      exterior: ['Faróis LED', 'Rodas 17"', 'Rack no teto', 'Protetor de cárter']
    }
  },
  {
    id: '4',
    brand: 'Ford',
    model: 'Ranger',
    year: 2024,
    category: 'pickup',
    price: { min: 180000, max: 250000 },
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    specifications: {
      engine: {
        displacement: '2.0 EcoBoost',
        power: '210 cv @ 5.500 rpm',
        torque: '35,7 kgfm @ 3.000 rpm',
        fuel: 'diesel',
        cylinders: 4,
        valves: 16
      },
      performance: {
        acceleration: '9,8s (0-100 km/h)',
        topSpeed: '175 km/h',
        consumption: {
          city: '8,5 km/l',
          highway: '11,2 km/l',
          combined: '9,6 km/l'
        }
      },
      dimensions: {
        length: '5.370 mm',
        width: '1.918 mm',
        height: '1.848 mm',
        wheelbase: '3.270 mm',
        groundClearance: '237 mm',
        weight: '2.180 kg'
      },
      capacity: {
        fuelTank: '80 L',
        trunk: '1.233 L',
        passengers: 5,
        doors: 4
      },
      transmission: {
        type: 'automatic',
        gears: 10
      },
      suspension: {
        front: 'Independente McPherson',
        rear: 'Eixo rígido com molas'
      },
      brakes: {
        front: 'Discos ventilados',
        rear: 'Discos ventilados'
      },
      wheels: {
        size: '265/65 R17',
        type: 'Liga leve'
      }
    },
    features: {
      safety: ['7 airbags', 'ABS', 'ESP', 'Controle de tração', 'Assistente de partida em rampa'],
      comfort: ['Ar condicionado automático', 'Bancos em couro', 'Direção elétrica', 'Travas elétricas'],
      technology: ['SYNC 4A', 'Tela 12"', 'Android Auto', 'Apple CarPlay', 'FordPass Connect'],
      exterior: ['Faróis LED', 'Barra antitorção', 'Estribo', 'Protetor de caçamba']
    }
  },
  {
    id: '5',
    brand: 'BMW',
    model: '320i',
    year: 2024,
    category: 'sedan',
    price: { min: 280000, max: 350000 },
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
    specifications: {
      engine: {
        displacement: '2.0 TwinPower Turbo',
        power: '184 cv @ 5.000 rpm',
        torque: '30,6 kgfm @ 1.350 rpm',
        fuel: 'gasoline',
        cylinders: 4,
        valves: 16
      },
      performance: {
        acceleration: '7,1s (0-100 km/h)',
        topSpeed: '235 km/h',
        consumption: {
          city: '9,2 km/l',
          highway: '13,5 km/l',
          combined: '10,8 km/l'
        }
      },
      dimensions: {
        length: '4.709 mm',
        width: '1.827 mm',
        height: '1.442 mm',
        wheelbase: '2.851 mm',
        groundClearance: '140 mm',
        weight: '1.540 kg'
      },
      capacity: {
        fuelTank: '59 L',
        trunk: '480 L',
        passengers: 5,
        doors: 4
      },
      transmission: {
        type: 'automatic',
        gears: 8
      },
      suspension: {
        front: 'Independente McPherson',
        rear: 'Independente multilink'
      },
      brakes: {
        front: 'Discos ventilados',
        rear: 'Discos ventilados'
      },
      wheels: {
        size: '225/50 R17',
        type: 'Liga leve BMW'
      }
    },
    features: {
      safety: ['6 airbags', 'BMW Active Safety', 'ABS', 'DSC', 'Controle de tração'],
      comfort: ['Ar condicionado automático', 'Bancos de couro Dakota', 'BMW Live Cockpit', 'Teto solar'],
      technology: ['iDrive 7.0', 'Tela 10.25"', 'BMW ConnectedDrive', 'Carregador wireless'],
      exterior: ['Faróis LED', 'Rodas 17"', 'Retrovisores elétricos', 'Saídas duplas do escapamento']
    }
  },
  {
    id: '6',
    brand: 'Audi',
    model: 'A3 Sportback',
    year: 2024,
    category: 'hatch',
    price: { min: 220000, max: 280000 },
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
    specifications: {
      engine: {
        displacement: '1.4 TFSI',
        power: '150 cv @ 5.000 rpm',
        torque: '25,5 kgfm @ 1.500 rpm',
        fuel: 'gasoline',
        cylinders: 4,
        valves: 16
      },
      performance: {
        acceleration: '8,4s (0-100 km/h)',
        topSpeed: '210 km/h',
        consumption: {
          city: '10,1 km/l',
          highway: '14,7 km/l',
          combined: '12,0 km/l'
        }
      },
      dimensions: {
        length: '4.343 mm',
        width: '1.815 mm',
        height: '1.458 mm',
        wheelbase: '2.630 mm',
        groundClearance: '142 mm',
        weight: '1.395 kg'
      },
      capacity: {
        fuelTank: '50 L',
        trunk: '380 L',
        passengers: 5,
        doors: 4
      },
      transmission: {
        type: 'automatic',
        gears: 7
      },
      suspension: {
        front: 'Independente McPherson',
        rear: 'Independente multilink'
      },
      brakes: {
        front: 'Discos ventilados',
        rear: 'Discos sólidos'
      },
      wheels: {
        size: '205/55 R16',
        type: 'Liga leve Audi'
      }
    },
    features: {
      safety: ['8 airbags', 'Audi pre sense', 'ABS', 'ESP', 'Controle de tração'],
      comfort: ['Ar condicionado automático', 'Bancos esportivos', 'Direção elétrica', 'MMI Navigation'],
      technology: ['MMI Touch', 'Tela 10.1"', 'Audi connect', 'Virtual Cockpit'],
      exterior: ['Faróis LED', 'Rodas 16"', 'Grade single frame', 'Spoiler traseiro']
    }
  }
];

export function useCars() {
  const [cars] = useState<Car[]>(mockCars);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);

  const brands = useMemo(() => {
    const uniqueBrands = Array.from(new Set(cars.map(car => car.brand))).sort();
    return uniqueBrands;
  }, [cars]);

  const categories = useMemo(() => {
    const categoryLabels = {
      hatch: 'Hatch',
      sedan: 'Sedan',
      suv: 'SUV',
      pickup: 'Pickup',
      coupe: 'Coupé',
      wagon: 'Wagon'
    };
    const uniqueCategories = Array.from(new Set(cars.map(car => car.category)));
    return uniqueCategories.map(cat => ({ value: cat, label: categoryLabels[cat] }));
  }, [cars]);

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           car.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = !selectedBrand || car.brand === selectedBrand;
      const matchesCategory = !selectedCategory || car.category === selectedCategory;
      const matchesPrice = car.price.min >= priceRange[0] && car.price.max <= priceRange[1];

      return matchesSearch && matchesBrand && matchesCategory && matchesPrice;
    });
  }, [cars, searchTerm, selectedBrand, selectedCategory, priceRange]);

  const getCarById = (id: string) => cars.find(car => car.id === id);

  return {
    cars: filteredCars,
    allCars: cars,
    brands,
    categories,
    searchTerm,
    setSearchTerm,
    selectedBrand,
    setSelectedBrand,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    getCarById
  };
}