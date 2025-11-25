import { Truck, Shield, DollarSign, Smartphone, Shirt, Sofa, Grid } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../features/ProductCard';
import { Button } from '../ui/button';

export function HomePage() {
  const { setCurrentPage } = useApp();

  return (
    <main>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#b8002d] to-[#8e0022] text-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Bem-vindo ao Compra Livre
          </h1>
          <p className="text-xl mb-8 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            As melhores ofertas e produtos de qualidade — com entrega rápida e preços imperdíveis.
          </p>
          <Button
            onClick={() => setCurrentPage('products')}
            size="lg"
            className="bg-[#002244] text-white hover:bg-[#003366] text-lg px-8 py-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300"
          >
            Ver Ofertas
          </Button>
        </div>
      </section>

      {/* Features/Advantages */}
      <section className="py-20 px-6 bg-[#f8f9fb]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center mb-4 text-[#002244]">Por que escolher a gente?</h2>
          <p className="text-center text-gray-600 mb-12">Benefícios que fazem a diferença</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="bg-[#b8002d]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck size={40} className="text-[#b8002d]" />
              </div>
              <h3 className="text-2xl mb-3 text-[#002244]">Entrega Rápida</h3>
              <p className="text-gray-600 leading-relaxed">
                Receba seu pedido em até 2 dias em todo o Brasil com rastreamento completo
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="bg-[#b8002d]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={40} className="text-[#b8002d]" />
              </div>
              <h3 className="text-2xl mb-3 text-[#002244]">Compra Segura</h3>
              <p className="text-gray-600 leading-relaxed">
                Seus dados e pagamentos são protegidos com criptografia de nível bancário
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="bg-[#b8002d]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign size={40} className="text-[#b8002d]" />
              </div>
              <h3 className="text-2xl mb-3 text-[#002244]">Melhores Preços</h3>
              <p className="text-gray-600 leading-relaxed">
                Ofertas e descontos exclusivos todos os dias para você economizar sempre
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center mb-4 text-[#002244]">Navegue por Categoria</h2>
          <p className="text-center text-gray-600 mb-12">Encontre exatamente o que procura</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <button
              onClick={() => setCurrentPage('products')}
              className="bg-gradient-to-br from-[#002244] to-[#003366] text-white p-10 rounded-xl hover:from-[#b8002d] hover:to-[#e0003f] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl group"
            >
              <Smartphone size={56} className="mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-xl">Eletrônicos</span>
            </button>
            
            <button
              onClick={() => setCurrentPage('products')}
              className="bg-gradient-to-br from-[#002244] to-[#003366] text-white p-10 rounded-xl hover:from-[#b8002d] hover:to-[#e0003f] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl group"
            >
              <Shirt size={56} className="mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-xl">Moda</span>
            </button>
            
            <button
              onClick={() => setCurrentPage('products')}
              className="bg-gradient-to-br from-[#002244] to-[#003366] text-white p-10 rounded-xl hover:from-[#b8002d] hover:to-[#e0003f] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl group"
            >
              <Sofa size={56} className="mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-xl">Móveis</span>
            </button>
            
            <button
              onClick={() => setCurrentPage('products')}
              className="bg-gradient-to-br from-[#002244] to-[#003366] text-white p-10 rounded-xl hover:from-[#b8002d] hover:to-[#e0003f] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl group"
            >
              <Grid size={56} className="mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-xl">Ver Todos</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-6 bg-[#f8f9fb]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-4 text-[#002244]">Produtos em Destaque</h2>
          <p className="text-center text-gray-600 mb-12">Selecionados especialmente para você</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => setCurrentPage('products')}
              size="lg"
              className="bg-[#b8002d] hover:bg-[#e0003f] text-white px-8"
            >
              Ver Todos os Produtos
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#002244] to-[#003366] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Pronto para começar?</h2>
          <p className="text-xl mb-8">
            Cadastre-se agora e ganhe 10% de desconto na primeira compra!
          </p>
          <Button
            onClick={() => setCurrentPage('cadastro')}
            size="lg"
            className="bg-[#b8002d] hover:bg-[#e0003f] text-white px-8"
          >
            Criar Conta Grátis
          </Button>
        </div>
      </section>
    </main>
  );
}
