import { Heart, ShoppingCart } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { PRODUCTS } from '../../data/products';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { ProductCard } from '../features/ProductCard';

export function Wishlist() {
  const { wishlist, user, setCurrentPage } = useApp();

  if (!user) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-xl text-gray-600 mb-4">Faça login para acessar sua lista de desejos</p>
            <Button onClick={() => setCurrentPage('login')}>
              Fazer Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const wishlistProducts = PRODUCTS.filter(product =>
    wishlist.some(item => item.productId === product.id)
  );

  return (
    <main className="min-h-[calc(100vh-140px)] bg-[#f8f9fb]">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl mb-2 text-[#002244]">Lista de Desejos</h1>
        <p className="text-gray-600 mb-8">Seus produtos favoritos salvos</p>

        {wishlistProducts.length === 0 ? (
          <Card>
            <CardContent className="py-20 text-center">
              <Heart size={64} className="mx-auto mb-4 text-gray-300" />
              <p className="text-xl text-gray-600 mb-4">Sua lista de desejos está vazia</p>
              <p className="text-gray-500 mb-6">
                Adicione produtos aos favoritos clicando no ícone de coração
              </p>
              <Button onClick={() => setCurrentPage('products')}>
                <ShoppingCart className="mr-2" size={18} />
                Explorar Produtos
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <p className="text-gray-600 mb-6">
              {wishlistProducts.length} {wishlistProducts.length === 1 ? 'produto' : 'produtos'} na sua lista
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
