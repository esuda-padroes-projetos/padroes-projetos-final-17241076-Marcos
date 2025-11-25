import { useMemo } from 'react';
import { useApp } from '../../contexts/AppContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../features/ProductCard';
import { ProductFilters } from '../features/ProductFilters';

export function ProductsPage() {
  const { filters } = useApp();

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Filter by category
    if (filters.category && filters.category !== 'all') {
      result = result.filter(p => p.category === filters.category);
    }

    // Filter by price range
    result = result.filter(
      p => p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [filters]);

  return (
    <main className="min-h-[calc(100vh-140px)] bg-[#f8f9fb]">
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl mb-2 text-[#002244]">Produtos Disponíveis</h1>
          <p className="text-gray-600 mb-8">
            Confira as melhores ofertas e novidades do Compra Livre!
          </p>

          <ProductFilters />

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <p className="text-xl text-gray-600">
                Nenhum produto encontrado com os filtros selecionados.
              </p>
              <p className="text-gray-500 mt-2">
                Tente ajustar os filtros ou limpar a busca.
              </p>
            </div>
          ) : (
            <>
              <p className="text-gray-600 mb-6">
                Mostrando {filteredProducts.length} {filteredProducts.length === 1 ? 'produto' : 'produtos'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
