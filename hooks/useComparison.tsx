import { useState, useCallback } from 'react';
import { Car } from './useCars';

const MAX_COMPARISON_CARS = 3;

export function useComparison() {
  const [comparisonCars, setComparisonCars] = useState<Car[]>([]);

  const addToComparison = useCallback((car: Car) => {
    setComparisonCars(prev => {
      // Se o carro já está na comparação, não adicionar
      if (prev.find(c => c.id === car.id)) {
        return prev;
      }
      
      // Se atingiu o limite máximo, remover o primeiro e adicionar o novo
      if (prev.length >= MAX_COMPARISON_CARS) {
        return [...prev.slice(1), car];
      }
      
      return [...prev, car];
    });
  }, []);

  const removeFromComparison = useCallback((carId: string) => {
    setComparisonCars(prev => prev.filter(car => car.id !== carId));
  }, []);

  const clearComparison = useCallback(() => {
    setComparisonCars([]);
  }, []);

  const isInComparison = useCallback((carId: string) => {
    return comparisonCars.some(car => car.id === carId);
  }, [comparisonCars]);

  const canAddMore = comparisonCars.length < MAX_COMPARISON_CARS;

  return {
    comparisonCars,
    addToComparison,
    removeFromComparison,
    clearComparison,
    isInComparison,
    canAddMore,
    maxCars: MAX_COMPARISON_CARS
  };
}