import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { Product } from '../../types';
import { useApp } from '../../contexts/AppContext';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Badge } from '../ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setCurrentPage, setSelectedProductId, isInWishlist, addToWishlist, removeFromWishlist } = useApp();
  
  const inWishlist = isInWishlist(product.id);

  const handleViewDetails = () => {
    setSelectedProductId(product.id);
    setCurrentPage('product-detail');
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
      onClick={handleViewDetails}
    >
      {/* Image Container */}
      <div className="relative h-48 bg-gray-100 overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-colors"
          title={inWishlist ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <Heart 
            size={18} 
            className={inWishlist ? 'fill-[#b8002d] text-[#b8002d]' : 'text-gray-600'}
          />
        </button>

        {/* Stock Badge */}
        {product.stock <= 5 && (
          <Badge className="absolute top-3 left-3 bg-[#b8002d]">
            Apenas {product.stock} restantes
          </Badge>
        )}

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button className="bg-white text-[#002244] px-4 py-2 rounded-lg flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
            <Eye size={18} />
            Ver Detalhes
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span className="ml-1 text-sm">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-500">({product.reviews} avaliações)</span>
        </div>

        {/* Name */}
        <h3 className="text-lg mb-2 text-[#002244] line-clamp-2 min-h-[3.5rem]">
          {product.name}
        </h3>

        {/* Price */}
        <div className="mb-4">
          <p className="text-3xl text-[#002244]">
            R$ {product.price.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500">ou 10x de R$ {(product.price / 10).toFixed(2)}</p>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`w-full py-3 rounded-lg transition-all flex items-center justify-center gap-2 ${
            product.stock === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-[#b8002d] text-white hover:bg-[#e0003f] hover:shadow-lg transform hover:-translate-y-0.5'
          }`}
        >
          <ShoppingCart size={18} />
          {product.stock === 0 ? 'Esgotado' : 'Adicionar'}
        </button>
      </div>
    </div>
  );
}
