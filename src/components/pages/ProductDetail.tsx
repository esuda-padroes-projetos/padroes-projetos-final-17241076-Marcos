import { useState } from 'react';
import { ShoppingCart, Heart, Star, Truck, Shield, RotateCcw, ChevronLeft, Plus, Minus } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { PRODUCTS } from '../../data/products';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';

export function ProductDetail() {
  const { 
    selectedProductId, 
    setCurrentPage, 
    addToCart, 
    isInWishlist, 
    addToWishlist, 
    removeFromWishlist 
  } = useApp();

  const product = PRODUCTS.find(p => p.id === selectedProductId);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <p>Produto não encontrado</p>
        <Button onClick={() => setCurrentPage('products')}>
          Voltar para produtos
        </Button>
      </div>
    );
  }

  const images = product.images || [product.image];
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  return (
    <main className="min-h-[calc(100vh-140px)] bg-[#f8f9fb]">
      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => setCurrentPage('products')}
          className="mb-6"
        >
          <ChevronLeft size={18} className="mr-2" />
          Voltar
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images Section */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <ImageWithFallback
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-[400px] object-contain"
              />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`flex-shrink-0 bg-white rounded-lg p-2 border-2 transition-all ${
                      selectedImage === idx
                        ? 'border-[#b8002d]'
                        : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${product.name} - ${idx + 1}`}
                      className="w-20 h-20 object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category & Stock */}
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{product.category}</Badge>
              {product.stock <= 5 && (
                <Badge className="bg-[#b8002d]">
                  Apenas {product.stock} restantes
                </Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="text-4xl text-[#002244]">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }
                  />
                ))}
              </div>
              <span className="text-lg">{product.rating}</span>
              <span className="text-gray-500">({product.reviews} avaliações)</span>
            </div>

            <Separator />

            {/* Price */}
            <div>
              <p className="text-5xl text-[#002244] mb-2">
                R$ {product.price.toFixed(2)}
              </p>
              <p className="text-gray-600">
                ou 10x de R$ {(product.price / 10).toFixed(2)} sem juros
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-gray-700">Quantidade:</span>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-gray-100 transition-colors"
                  disabled={quantity <= 1}
                >
                  <Minus size={18} />
                </button>
                <span className="px-6 py-2 min-w-[60px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-2 hover:bg-gray-100 transition-colors"
                  disabled={quantity >= product.stock}
                >
                  <Plus size={18} />
                </button>
              </div>
              <span className="text-sm text-gray-500">
                {product.stock} disponíveis
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 bg-[#b8002d] hover:bg-[#e0003f] text-white h-14 text-lg"
              >
                <ShoppingCart className="mr-2" size={20} />
                Adicionar ao Carrinho
              </Button>
              <Button
                onClick={handleWishlistToggle}
                variant="outline"
                className="h-14 px-6"
              >
                <Heart 
                  size={20} 
                  className={inWishlist ? 'fill-[#b8002d] text-[#b8002d]' : ''}
                />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg">
                <Truck className="text-[#b8002d] mb-2" size={24} />
                <span className="text-sm">Frete Grátis</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg">
                <Shield className="text-[#b8002d] mb-2" size={24} />
                <span className="text-sm">Compra Segura</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg">
                <RotateCcw className="text-[#b8002d] mb-2" size={24} />
                <span className="text-sm">Troca Grátis</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full lg:w-auto">
              <TabsTrigger value="description">Descrição</TabsTrigger>
              <TabsTrigger value="specs">Especificações</TabsTrigger>
              <TabsTrigger value="reviews">Avaliações ({product.reviews})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="bg-white rounded-lg p-6 mt-4">
              <h3 className="text-2xl mb-4 text-[#002244]">Sobre este produto</h3>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </TabsContent>

            <TabsContent value="specs" className="bg-white rounded-lg p-6 mt-4">
              <h3 className="text-2xl mb-4 text-[#002244]">Especificações Técnicas</h3>
              <div className="space-y-2">
                <div className="flex py-2 border-b">
                  <span className="w-1/3 text-gray-600">Marca:</span>
                  <span>Compra Livre</span>
                </div>
                <div className="flex py-2 border-b">
                  <span className="w-1/3 text-gray-600">Modelo:</span>
                  <span>{product.name}</span>
                </div>
                <div className="flex py-2 border-b">
                  <span className="w-1/3 text-gray-600">Código:</span>
                  <span>#{product.id.toString().padStart(6, '0')}</span>
                </div>
                <div className="flex py-2 border-b">
                  <span className="w-1/3 text-gray-600">Garantia:</span>
                  <span>12 meses</span>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="bg-white rounded-lg p-6 mt-4">
              <h3 className="text-2xl mb-4 text-[#002244]">Avaliações dos Clientes</h3>
              <div className="space-y-4">
                {/* Mock Reviews */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border-b pb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, j) => (
                          <Star
                            key={j}
                            size={16}
                            className="fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">Cliente Verificado</span>
                    </div>
                    <p className="text-gray-700">
                      Produto excelente! Superou minhas expectativas. Entrega rápida e embalagem perfeita.
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </main>
  );
}
