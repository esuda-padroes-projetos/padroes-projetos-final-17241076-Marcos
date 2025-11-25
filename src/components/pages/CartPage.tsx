import { ShoppingCart, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Separator } from '../ui/separator';

export function CartPage() {
  const { 
    cartItems, 
    isLoggedIn, 
    setCurrentPage, 
    removeFromCart, 
    updateQuantity,
    getTotalItems,
    getCartTotal,
    createOrder
  } = useApp();

  const handleCheckout = () => {
    createOrder();
  };

  return (
    <main className="container max-w-7xl mx-auto px-4 py-12 min-h-[calc(100vh-140px)]">
      <section>
        <h1 className="text-5xl mb-2 text-[#002244]">
          🛒 Seu Carrinho de Compras
        </h1>
        <p className="text-gray-600 mb-8">
          {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'itens'} no carrinho
        </p>

        {!isLoggedIn ? (
          <Card>
            <CardContent className="py-20 text-center">
              <ShoppingCart size={64} className="mx-auto mb-4 text-gray-300" />
              <p className="text-xl text-gray-600 mb-4">
                Você precisa estar logado para acessar seu carrinho.
              </p>
              <Button 
                onClick={() => setCurrentPage('login')}
                className="bg-[#b8002d] hover:bg-[#e0003f]"
              >
                Fazer Login
              </Button>
            </CardContent>
          </Card>
        ) : cartItems.length === 0 ? (
          <Card>
            <CardContent className="py-20 text-center">
              <ShoppingCart size={64} className="mx-auto mb-4 text-gray-300" />
              <p className="text-xl text-gray-600 mb-4">Seu carrinho está vazio</p>
              <p className="text-gray-500 mb-6">
                Adicione produtos ao carrinho para continuar comprando
              </p>
              <Button 
                onClick={() => setCurrentPage('products')}
                className="bg-[#b8002d] hover:bg-[#e0003f]"
              >
                Ver Produtos
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="flex-1 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      {/* Image */}
                      <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="max-w-full max-h-full object-contain p-2"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1">
                        <h3 
                          className="text-xl text-[#002244] mb-2 hover:text-[#b8002d] cursor-pointer transition-colors"
                          onClick={() => {
                            setCurrentPage('product-detail');
                          }}
                        >
                          {item.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {item.description}
                        </p>

                        <div className="flex items-center justify-between">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-4">
                            <div className="flex items-center border rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-2 hover:bg-gray-100 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <Minus size={18} />
                              </button>
                              <span className="px-6 py-2 min-w-[60px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-2 hover:bg-gray-100 transition-colors"
                                disabled={item.quantity >= item.stock}
                              >
                                <Plus size={18} />
                              </button>
                            </div>

                            {/* Remove Button */}
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#b8002d] hover:text-[#002244] transition-colors p-2"
                              title="Remover item"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="text-sm text-gray-500">
                              R$ {item.price.toFixed(2)} cada
                            </p>
                            <p className="text-2xl text-[#002244]">
                              R$ {(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:w-96 shrink-0">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <h3 className="text-2xl text-[#002244] mb-6">
                    Resumo do Pedido
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({getTotalItems()} itens)</span>
                      <span>R$ {getCartTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Frete</span>
                      <span className="text-green-600">Grátis</span>
                    </div>

                    <Separator />

                    <div className="flex justify-between items-center">
                      <span className="text-xl">Total</span>
                      <span className="text-3xl text-[#b8002d]">
                        R$ {getCartTotal().toFixed(2)}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500">
                      ou 10x de R$ {(getCartTotal() / 10).toFixed(2)} sem juros
                    </p>
                  </div>

                  <Button
                    onClick={handleCheckout}
                    className="w-full bg-[#b8002d] hover:bg-[#e0003f] text-white h-14 text-lg"
                  >
                    Finalizar Compra
                    <ArrowRight className="ml-2" size={20} />
                  </Button>

                  <Button
                    onClick={() => setCurrentPage('products')}
                    variant="outline"
                    className="w-full mt-3"
                  >
                    Continuar Comprando
                  </Button>

                  {/* Trust Badges */}
                  <div className="mt-6 pt-6 border-t space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        ✓
                      </div>
                      <span>Compra 100% segura</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        ✓
                      </div>
                      <span>Frete grátis para todo Brasil</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        ✓
                      </div>
                      <span>Troca grátis em 30 dias</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
