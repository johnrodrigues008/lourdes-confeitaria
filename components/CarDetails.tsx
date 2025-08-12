import { Car } from '../hooks/useCars';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Scale, 
  Zap, 
  Gauge, 
  Ruler, 
  Shield, 
  Star, 
  Settings, 
  Car as CarIcon 
} from 'lucide-react';

interface CarDetailsProps {
  car: Car;
  onBack: () => void;
  onAddToComparison: (car: Car) => void;
  isInComparison: boolean;
  canAddToComparison: boolean;
}

export function CarDetails({ 
  car, 
  onBack, 
  onAddToComparison, 
  isInComparison, 
  canAddToComparison 
}: CarDetailsProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(price);
  };

  const fuelLabels = {
    flex: 'Flex',
    gasoline: 'Gasolina',
    diesel: 'Diesel',
    hybrid: 'Híbrido',
    electric: 'Elétrico'
  };

  const transmissionLabels = {
    manual: 'Manual',
    automatic: 'Automático',
    cvt: 'CVT'
  };

  const categoryLabels = {
    hatch: 'Hatch',
    sedan: 'Sedan',
    suv: 'SUV',
    pickup: 'Pickup',
    coupe: 'Coupé',
    wagon: 'Wagon'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <div className="flex-1">
          <h1>{car.brand} {car.model}</h1>
          <p className="text-muted-foreground">
            {formatPrice(car.price.min)} - {formatPrice(car.price.max)}
          </p>
        </div>
        {!isInComparison && canAddToComparison && (
          <Button onClick={() => onAddToComparison(car)}>
            <Scale className="h-4 w-4 mr-2" />
            Adicionar à Comparação
          </Button>
        )}
      </div>

      {/* Imagem principal e badges */}
      <Card>
        <CardContent className="p-0">
          <div className="relative">
            <ImageWithFallback
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-64 md:h-80 object-cover rounded-t-lg"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant="secondary">
                {categoryLabels[car.category]}
              </Badge>
              <Badge>
                {car.year}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Especificações detalhadas */}
      <Tabs defaultValue="engine" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="engine" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Motor
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <Gauge className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="dimensions" className="flex items-center gap-2">
            <Ruler className="h-4 w-4" />
            Dimensões
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            Equipamentos
          </TabsTrigger>
          <TabsTrigger value="specs" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Outros
          </TabsTrigger>
        </TabsList>

        <TabsContent value="engine" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Especificações do Motor
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4>Cilindrada</h4>
                  <p className="text-muted-foreground">{car.specifications.engine.displacement}</p>
                </div>
                <div>
                  <h4>Potência</h4>
                  <p className="text-muted-foreground">{car.specifications.engine.power}</p>
                </div>
                <div>
                  <h4>Torque</h4>
                  <p className="text-muted-foreground">{car.specifications.engine.torque}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4>Combustível</h4>
                  <p className="text-muted-foreground">{fuelLabels[car.specifications.engine.fuel]}</p>
                </div>
                <div>
                  <h4>Cilindros</h4>
                  <p className="text-muted-foreground">{car.specifications.engine.cylinders}</p>
                </div>
                <div>
                  <h4>Válvulas</h4>
                  <p className="text-muted-foreground">{car.specifications.engine.valves}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gauge className="h-5 w-5" />
                Performance e Consumo
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4>Aceleração (0-100 km/h)</h4>
                  <p className="text-muted-foreground">{car.specifications.performance.acceleration}</p>
                </div>
                <div>
                  <h4>Velocidade Máxima</h4>
                  <p className="text-muted-foreground">{car.specifications.performance.topSpeed}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4>Consumo na Cidade</h4>
                  <p className="text-muted-foreground">{car.specifications.performance.consumption.city}</p>
                </div>
                <div>
                  <h4>Consumo na Estrada</h4>
                  <p className="text-muted-foreground">{car.specifications.performance.consumption.highway}</p>
                </div>
                <div>
                  <h4>Consumo Médio</h4>
                  <p className="text-muted-foreground">{car.specifications.performance.consumption.combined}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dimensions" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ruler className="h-5 w-5" />
                Dimensões e Capacidade
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4>Dimensões Externas</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Comprimento</p>
                    <p>{car.specifications.dimensions.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Largura</p>
                    <p>{car.specifications.dimensions.width}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Altura</p>
                    <p>{car.specifications.dimensions.height}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Entre-eixos</p>
                    <p>{car.specifications.dimensions.wheelbase}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Altura do solo</p>
                  <p>{car.specifications.dimensions.groundClearance}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Peso</p>
                  <p>{car.specifications.dimensions.weight}</p>
                </div>
              </div>
              <div className="space-y-4">
                <h4>Capacidades</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Passageiros</p>
                    <p>{car.specifications.capacity.passengers} pessoas</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Portas</p>
                    <p>{car.specifications.capacity.doors}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Porta-malas</p>
                    <p>{car.specifications.capacity.trunk}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tanque de combustível</p>
                    <p>{car.specifications.capacity.fuelTank}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Segurança
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {car.features.safety.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-600 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Conforto
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {car.features.comfort.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Tecnologia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {car.features.technology.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-600 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CarIcon className="h-5 w-5" />
                  Exterior
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {car.features.exterior.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-600 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="specs" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Transmissão</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Tipo</p>
                  <p>{transmissionLabels[car.specifications.transmission.type]}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Marchas</p>
                  <p>{car.specifications.transmission.gears || 'CVT'}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Suspensão</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Dianteira</p>
                  <p>{car.specifications.suspension.front}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Traseira</p>
                  <p>{car.specifications.suspension.rear}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Freios</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Dianteiros</p>
                  <p>{car.specifications.brakes.front}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Traseiros</p>
                  <p>{car.specifications.brakes.rear}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Rodas e Pneus</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Tamanho</p>
                  <p>{car.specifications.wheels.size}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tipo</p>
                  <p>{car.specifications.wheels.type}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}