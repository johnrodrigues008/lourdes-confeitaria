'use client';

import { useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useCart } from '@/hooks/useCart';
import { ProductCard } from '@/components/ProductCard';
import { ProductFilters } from '@/components/ProductFilters';
import { ProductDetails } from '@/components/ProductDetails';
import { CartSidebar } from '@/components/CartSidebar';
import { CheckoutModal } from '@/components/CheckoutModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ImageWithFallback } from '@/components/figma/ImageWithFallback';
import { 
  Cake, 
  ShoppingCart, 
  Menu, 
  X, 
  Star, 
  MapPin, 
  Phone, 
  Clock,
  Heart,
  Award
} from 'lucide-react';

export default function Home() {
    const {
    products,
    featuredProducts,
    categories,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange
  } = useProducts();

  const {
    items,
    customerData,
    setCustomerData,
    addItem,
    removeItem,
    updateQuantity,
    updateNotes,
    totalItems,
    totalPrice,
    sendOrderToWhatsApp
  } = useCart();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProductDetailsOpen, setIsProductDetailsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleViewProduct = (product: any) => {
    setSelectedProduct(product);
    setIsProductDetailsOpen(true);
  };

  const handleAddToCart = (product: any) => {
    addItem(product, 1);
    // Feedback visual (toast seria ideal, mas vamos usar alert simples)
    // toast.success(`${product.name} adicionado ao carrinho!`);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleSendToWhatsApp = () => {
    sendOrderToWhatsApp('5511999999999'); // Substitua pelo número real
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-40 border-b border-pink-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-2 rounded-xl">
                <Cake className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  Lourdes, Bolos, Doce & Salgados
                </h1>
                <p className="text-muted-foreground text-sm">Confeitaria Artesanal</p>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center gap-4">
              <Button
                variant="outline"
                className="relative"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Carrinho
                {totalItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-pink-500">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="lg:hidden relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-pink-500 text-xs h-5 w-5 p-0 flex items-center justify-center">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-r from-pink-500 to-rose-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl mb-4">
            Bolos Artesanais Feitos com Amor ❤️
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Sabores únicos, ingredientes frescos e receitas especiais para tornar seus momentos ainda mais doces
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-full">
              <Award className="h-4 w-4" />
              Receitas Artesanais
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-full">
              <Clock className="h-4 w-4" />
              Entrega Rápida
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-full">
              <Heart className="h-4 w-4" />
              Feito com Carinho
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl mb-4 flex items-center justify-center gap-2">
                <Star className="h-6 w-6 text-yellow-500" />
                Destaques da Casa
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Nossos bolos mais queridos pelos clientes, feitos com receitas especiais
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.slice(0, 6).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onViewDetails={handleViewProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Sidebar - Filtros (mobile) */}
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm">
              <div className="fixed left-0 top-0 h-full w-80 bg-white p-4 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl">Filtros</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSidebarOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <ProductFilters
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  categories={categories}
                  totalProducts={products.length}
                />
              </div>
            </div>
          )}

          {/* Sidebar - Desktop */}
          <div className="hidden lg:block lg:col-span-1">
            <ProductFilters
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              categories={categories}
              totalProducts={products.length}
            />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">Nosso Cardápio</h2>
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-4 w-4 mr-2" />
                Filtros
              </Button>
            </div>

            {products.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Cake className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl mb-2">Nenhum produto encontrado</h3>
                  <p className="text-muted-foreground">
                    Ajuste os filtros para encontrar o bolo perfeito para você
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onViewDetails={handleViewProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <footer className="bg-white border-t border-pink-200 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <MapPin className="h-6 w-6 text-pink-500" />
              <div>
                <h3 className="mb-1">Endereço</h3>
                <p className="text-muted-foreground text-sm">
                  Rua jerivá, lote - 10<br />
                  Brasília, DF - CEP: 71928-360
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Phone className="h-6 w-6 text-pink-500" />
              <div>
                <h3 className="mb-1">WhatsApp</h3>
                <p className="text-muted-foreground text-sm">
                  (61) 99239-4868
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="h-6 w-6 text-pink-500" />
              <div>
                <h3 className="mb-1">Funcionamento</h3>
                <p className="text-muted-foreground text-sm">
                  Seg a Sáb: 8h às 20h<br />
                  Dom: 9h às 18h
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProductDetails
        product={selectedProduct}
        isOpen={isProductDetailsOpen}
        onClose={() => setIsProductDetailsOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        totalPrice={totalPrice}
        totalItems={totalItems}
        onUpdateQuantity={updateQuantity}
        onUpdateNotes={updateNotes}
        onRemoveItem={removeItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        customerData={customerData}
        onUpdateCustomerData={(data) => setCustomerData(prev => ({ ...prev, ...data }))}
        totalPrice={totalPrice}
        itemCount={totalItems}
        onSendToWhatsApp={handleSendToWhatsApp}
      />
    </div>
  );
}
