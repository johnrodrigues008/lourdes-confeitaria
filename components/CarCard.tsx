import { Car } from "../hooks/useCars";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Plus,
  Minus,
  Eye,
  Fuel,
  Users,
  Gauge,
  Calendar,
} from "lucide-react";

interface CarCardProps {
  car: Car;
  onViewDetails: (car: Car) => void;
  onAddToComparison: (car: Car) => void;
  onRemoveFromComparison: (carId: string) => void;
  isInComparison: boolean;
  canAddToComparison: boolean;
}

const categoryLabels = {
  hatch: "Hatch",
  sedan: "Sedan",
  suv: "SUV",
  pickup: "Pickup",
  coupe: "Coupé",
  wagon: "Wagon",
};

const fuelLabels = {
  flex: "Flex",
  gasoline: "Gasolina",
  diesel: "Diesel",
  hybrid: "Híbrido",
  electric: "Elétrico",
};

export function CarCard({
  car,
  onViewDetails,
  onAddToComparison,
  onRemoveFromComparison,
  isInComparison,
  canAddToComparison,
}: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="relative">
        <ImageWithFallback
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary">
            {categoryLabels[car.category]}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge>{car.year}</Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="mb-3">
          <h3 className="mb-1">
            {car.brand} {car.model}
          </h3>
          <p className="text-muted-foreground">
            {formatPrice(car.price.min)} -{" "}
            {formatPrice(car.price.max)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Fuel className="h-4 w-4" />
            <span className="text-sm">
              {fuelLabels[car.specifications.engine.fuel]}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="text-sm">
              {car.specifications.capacity.passengers} lugares
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Gauge className="h-4 w-4" />
            <span className="text-sm">
              {car.specifications.engine.power}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">
              {car.specifications.engine.displacement}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => onViewDetails(car)}
        >
          <Eye className="h-4 w-4 mr-2" />
          Ver Detalhes
        </Button>

        {isInComparison ? (
          <Button
            variant="destructive"
            size="icon"
            onClick={() => onRemoveFromComparison(car.id)}
          >
            <Minus className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            size="icon"
            disabled={!canAddToComparison}
            onClick={() => onAddToComparison(car)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}