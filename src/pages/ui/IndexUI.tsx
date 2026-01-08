import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { CollectionCard } from '@/components/CollectionCard';
import { FloatingCart } from '@/components/FloatingCart';
import { NewsletterSection } from '@/components/NewsletterSection';
import { EcommerceTemplate } from '@/templates/EcommerceTemplate';
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex';
import { Brain, Waves, Zap } from 'lucide-react';

/**
 * EDITABLE UI - IndexUI (AdaFlow Landing Page)
 * 
 * Ultra-modern wellness DTC landing page
 */

interface IndexUIProps {
  logic: UseIndexLogicReturn;
}

export const IndexUI = ({ logic }: IndexUIProps) => {
  const {
    collections,
    loading,
    loadingCollections,
    selectedCollectionId,
    filteredProducts,
    handleViewCollectionProducts,
    handleShowAllProducts,
  } = logic;

  return (
    <EcommerceTemplate showCart={true}>
      {/* Hero Section - Immersive Full Screen */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Staggered Reveal Headlines */}
          <div className="stagger-fade-in mb-8">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Recupera tu <span className="bg-gradient-to-r from-coral to-lime bg-clip-text text-transparent">Flow</span>
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 font-medium">
              Ciencia ancestral en una gomita.
            </p>
          </div>

          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Adaptógenos potentes para el estrés moderno. Enfoque sin nervios, calma sin sueño.
          </p>

          {/* Magnetic CTA Button */}
          <Button 
            size="lg" 
            onClick={() => {
              document.getElementById('products')?.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
              });
            }}
            className="h-16 px-12 text-lg font-bold rounded-full gradient-cta shadow-2xl hover:shadow-coral/50 hover:scale-105 transition-all duration-300"
          >
            Prueba el Starter Kit
          </Button>

          {/* Hero Visual - Floating Gummies */}
          <div className="mt-16 relative">
            <img 
              src="/hero.jpg" 
              alt="AdaFlow Gummies" 
              className="w-full max-w-4xl mx-auto rounded-3xl shadow-2xl animate-float"
            />
          </div>
        </div>
      </section>

      {/* Trust Marquee Bar */}
      <div className="glass-effect border-y border-white/20 overflow-hidden">
        <div className="flex whitespace-nowrap py-4 animate-marquee">
          <div className="flex items-center space-x-8 text-sm font-semibold text-secondary px-4">
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>100% Vegano</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>Sin Azúcar Añadido</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>Respaldado por Ciencia</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>Ingredientes Naturales</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>Envío Gratis +$50</span>
            </span>
          </div>
          <div className="flex items-center space-x-8 text-sm font-semibold text-secondary px-4">
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>100% Vegano</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>Sin Azúcar Añadido</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>Respaldado por Ciencia</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>Ingredientes Naturales</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>⭐</span>
              <span>Envío Gratis +$50</span>
            </span>
          </div>
        </div>
      </div>

      {/* Benefits Grid Section */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-16">
            Beneficios Respaldados por la Ciencia
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-fade-in">
            {/* Card 1 - Focus */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-coral/10 rounded-2xl flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-coral" />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">Claridad Mental</h3>
              <p className="text-muted-foreground leading-relaxed">
                Despeja la niebla cerebral para un trabajo profundo. Potencia tu enfoque con Melena de León y Rhodiola.
              </p>
            </div>

            {/* Card 2 - Calm */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-accent/30 rounded-2xl flex items-center justify-center mb-6">
                <Waves className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">Calma Sostenida</h3>
              <p className="text-muted-foreground leading-relaxed">
                Relajación sin sedación. Mantente zen bajo presión con Ashwagandha y L-Teanina.
              </p>
            </div>

            {/* Card 3 - Energy */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-lime/50 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">Energía Limpia</h3>
              <p className="text-muted-foreground leading-relaxed">
                Vitalidad constante sin el bajón de la cafeína. Energía natural con Cordyceps y Ginseng.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
              {selectedCollectionId 
                ? `Productos de ${collections.find(c => c.id === selectedCollectionId)?.name || 'Colección'}` 
                : 'Nuestros Productos'
              }
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada gomita está formulada con ingredientes premium, probados clínicamente.
            </p>
          </div>
          
          {selectedCollectionId && (
            <div className="flex justify-center mb-8">
              <Button 
                variant="outline" 
                onClick={handleShowAllProducts}
                className="rounded-full"
              >
                Ver Todos los Productos
              </Button>
            </div>
          )}
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-3xl h-96 animate-pulse"></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No hay productos disponibles.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Collections Section */}
      {!loadingCollections && collections.length > 0 && (
        <section id="collections" className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-16">
              Colecciones Especiales
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections.map((collection) => (
                <CollectionCard 
                  key={collection.id} 
                  collection={collection} 
                  onViewProducts={handleViewCollectionProducts} 
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <NewsletterSection />

      {/* Final CTA Section */}
      <section className="relative py-24 gradient-hero overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-coral/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
            ¿Listo para sentir la diferencia?
          </h2>
          
          <Button 
            size="lg" 
            onClick={() => {
              document.getElementById('products')?.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
              });
            }}
            className="h-20 px-16 text-xl font-bold rounded-full gradient-cta shadow-2xl hover:shadow-coral/50 hover:scale-105 transition-all duration-300 mb-8"
          >
            Comprar AdaFlow Ahora - Garantía de 30 días
          </Button>

          <p className="text-white/80 text-lg">
            🌿 Envío gratis en pedidos +$50 | 🔄 Garantía de satisfacción 30 días
          </p>
        </div>
      </section>

      <FloatingCart />
    </EcommerceTemplate>
  );
};