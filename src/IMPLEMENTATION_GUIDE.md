# 🚀 GUIA DE IMPLEMENTAÇÃO - COMPRA LIVRE v2.0

## 📚 Índice
1. [Visão Geral](#visão-geral)
2. [Exemplos de Código](#exemplos-de-código)
3. [Padrões de Projeto](#padrões-de-projeto)
4. [Otimizações](#otimizações)
5. [Boas Práticas](#boas-práticas)

---

## 🎯 Visão Geral

Este projeto demonstra uma arquitetura moderna e escalável para e-commerce usando:
- **React 18** com TypeScript
- **Context API** para estado global
- **ShadCN UI** para componentes
- **Tailwind CSS** para estilização
- **Sonner** para notificações

---

## 💻 Exemplos de Código

### 1. Context API com TypeScript

```typescript
// contexts/AppContext.tsx
interface AppContextType {
  user: User | null;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  // ... outros métodos
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
```

**Vantagens:**
- Tipo seguro
- Auto-complete no IDE
- Detecção de erros em tempo de desenvolvimento
- Documentação implícita

---

### 2. Toast Notifications com Feedback

```typescript
// Exemplo: Adicionar ao carrinho com feedback
const addToCart = (product: Product) => {
  const existingItem = cartItems.find(item => item.id === product.id);
  
  if (existingItem) {
    // Atualizar quantidade
    setCartItems(cartItems.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
    
    toast.success('Quantidade atualizada!', {
      description: `${product.name} (${existingItem.quantity + 1}x)`
    });
  } else {
    // Adicionar novo item
    setCartItems([...cartItems, { ...product, quantity: 1 }]);
    
    toast.success('Produto adicionado!', {
      description: product.name,
      action: {
        label: 'Ver carrinho',
        onClick: () => setCurrentPage('cart')
      }
    });
  }
};
```

**Benefícios:**
- Feedback imediato ao usuário
- Action button para navegação rápida
- Melhor UX e conversão

---

### 3. Filtros com useMemo

```typescript
// components/pages/ProductsPage.tsx
const filteredProducts = useMemo(() => {
  let result = [...PRODUCTS];

  // Filtro por categoria
  if (filters.category && filters.category !== 'all') {
    result = result.filter(p => p.category === filters.category);
  }

  // Filtro por preço
  result = result.filter(
    p => p.price >= filters.minPrice && p.price <= filters.maxPrice
  );

  // Busca por texto
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    result = result.filter(
      p => p.name.toLowerCase().includes(query) ||
           p.description.toLowerCase().includes(query)
    );
  }

  // Ordenação
  switch (filters.sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    // ... outros casos
  }

  return result;
}, [filters]);
```

**Performance:**
- Recalcula apenas quando `filters` muda
- Evita processamento desnecessário
- Melhor responsividade

---

### 4. Componente ProductCard com Microinterações

```typescript
export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isInWishlist, addToWishlist } = useApp();
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="group cursor-pointer hover:shadow-xl transition-all duration-300">
      {/* Image com hover effect */}
      <div className="relative overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Wishlist button com feedback visual */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            inWishlist ? removeFromWishlist(product.id) : addToWishlist(product.id);
          }}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full"
        >
          <Heart 
            className={inWishlist ? 'fill-[#b8002d] text-[#b8002d]' : 'text-gray-600'}
          />
        </button>

        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 
                        opacity-0 group-hover:opacity-100 transition-all">
          <button className="transform translate-y-4 group-hover:translate-y-0 
                           transition-transform">
            Ver Detalhes
          </button>
        </div>
      </div>

      {/* Content with rating */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <Star className="fill-yellow-400 text-yellow-400" />
          <span>{product.rating}</span>
          <span className="text-gray-500">({product.reviews})</span>
        </div>
        
        <h3 className="line-clamp-2 min-h-[3.5rem]">{product.name}</h3>
        
        <p className="text-3xl">{formatCurrency(product.price)}</p>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="w-full hover:-translate-y-0.5 hover:shadow-lg transition-all"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
}
```

**Destaques:**
- Animações suaves em hover
- Feedback visual claro
- Stopropagation para evitar conflitos
- Line-clamp para consistência visual

---

### 5. Persistência com LocalStorage

```typescript
// Salvar carrinho
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cartItems));
}, [cartItems]);

// Carregar carrinho
useEffect(() => {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    setCartItems(JSON.parse(savedCart));
  }
}, []);
```

**Vantagens:**
- Dados persistem entre sessões
- Carrinho salvo mesmo após fechar navegador
- Melhor experiência do usuário

---

## 🏗️ Padrões de Projeto

### 1. Compound Components Pattern

```typescript
// Componente Card modular
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descrição</CardDescription>
  </CardHeader>
  <CardContent>
    Conteúdo aqui
  </CardContent>
</Card>
```

### 2. Render Props Pattern

```typescript
<DataFetcher
  url="/api/products"
  render={(data, loading, error) => (
    loading ? <Skeleton /> : <ProductList products={data} />
  )}
/>
```

### 3. Container/Presenter Pattern

```typescript
// Container (lógica)
function ProductsPageContainer() {
  const { filters, products } = useApp();
  const filteredProducts = filterProducts(products, filters);
  
  return <ProductsPagePresenter products={filteredProducts} />;
}

// Presenter (UI)
function ProductsPagePresenter({ products }) {
  return (
    <div>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
```

---

## ⚡ Otimizações

### 1. Code Splitting

```typescript
// Lazy loading de páginas
const AdminPanel = React.lazy(() => import('./pages/AdminPanel'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Suspense>
  );
}
```

### 2. Image Optimization

```typescript
// ImageWithFallback já implementado
<ImageWithFallback
  src={imageUrl}
  alt="Produto"
  className="w-full"
  loading="lazy" // Lazy loading nativo
/>
```

### 3. Debounce em Search

```typescript
const debouncedSearch = useMemo(
  () => debounce((query: string) => {
    setFilters({ searchQuery: query });
  }, 300),
  []
);

<Input
  onChange={(e) => debouncedSearch(e.target.value)}
  placeholder="Buscar..."
/>
```

---

## ✅ Boas Práticas

### 1. Tipagem Forte

```typescript
// ❌ Evitar
const product: any = {...};

// ✅ Preferir
interface Product {
  id: number;
  name: string;
  price: number;
}

const product: Product = {...};
```

### 2. Validação de Dados

```typescript
// Validar antes de adicionar ao carrinho
const addToCart = (product: Product) => {
  // Validar estoque
  if (product.stock <= 0) {
    toast.error('Produto fora de estoque');
    return;
  }
  
  // Validar quantidade máxima
  const currentItem = cartItems.find(i => i.id === product.id);
  if (currentItem && currentItem.quantity >= product.stock) {
    toast.error(`Apenas ${product.stock} unidades disponíveis`);
    return;
  }
  
  // Adicionar ao carrinho
  // ...
};
```

### 3. Error Boundaries

```typescript
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    console.error('Error:', error, errorInfo);
    // Enviar para Sentry ou similar
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}

// Usar
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### 4. Acessibilidade

```typescript
// ✅ Bom
<button
  aria-label="Adicionar ao carrinho"
  title="Adicionar ao carrinho"
  onClick={addToCart}
>
  <ShoppingCart aria-hidden="true" />
</button>

// Navegação por teclado
<div
  role="button"
  tabIndex={0}
  onKeyPress={(e) => e.key === 'Enter' && handleClick()}
  onClick={handleClick}
>
  Clique aqui
</div>
```

---

## 🎨 Sistema de Design

### Cores Principais
```css
--primary: #002244    /* Azul escuro */
--secondary: #b8002d  /* Vermelho */
--accent: #e0003f     /* Vermelho claro */
--background: #f8f9fb /* Cinza claro */
```

### Espaçamento Consistente
```typescript
// Usar classes Tailwind padronizadas
<div className="p-6">      // padding: 1.5rem
<div className="gap-4">    // gap: 1rem
<div className="mb-8">     // margin-bottom: 2rem
```

### Animações Suaves
```css
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
```

---

## 🧪 Testes (Futuro)

### Teste Unitário
```typescript
describe('useApp', () => {
  it('should add product to cart', () => {
    const { result } = renderHook(() => useApp());
    
    act(() => {
      result.current.addToCart(mockProduct);
    });
    
    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.getTotalItems()).toBe(1);
  });
});
```

### Teste E2E
```typescript
test('complete purchase flow', async ({ page }) => {
  await page.goto('/products');
  await page.click('[data-testid="product-1"]');
  await page.click('[data-testid="add-to-cart"]');
  await page.goto('/cart');
  await page.click('[data-testid="checkout"]');
  
  await expect(page).toHaveURL('/orders');
  await expect(page.locator('.success-message')).toBeVisible();
});
```

---

## 📱 Responsividade

### Mobile First
```typescript
// ✅ Bom: Mobile first
<div className="flex flex-col md:flex-row lg:gap-8">

// ❌ Evitar: Desktop first
<div className="flex flex-row mobile:flex-col">
```

### Breakpoints Tailwind
```
sm: 640px   // Small devices
md: 768px   // Tablets
lg: 1024px  // Laptops
xl: 1280px  // Desktops
2xl: 1536px // Large screens
```

---

## 🔒 Segurança

### Sanitização de Inputs
```typescript
import DOMPurify from 'dompurify';

const sanitizedHTML = DOMPurify.sanitize(userInput);
```

### Validação de Dados
```typescript
import { z } from 'zod';

const userSchema = z.object({
  name: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(6)
});

const result = userSchema.safeParse(formData);
if (!result.success) {
  console.error(result.error);
}
```

---

## 📊 Métricas & Monitoramento

### Performance Metrics
```typescript
// Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);  // Cumulative Layout Shift
getFID(console.log);  // First Input Delay
getFCP(console.log);  // First Contentful Paint
getLCP(console.log);  // Largest Contentful Paint
getTTFB(console.log); // Time to First Byte
```

### Custom Events
```typescript
// Analytics
const trackEvent = (category: string, action: string, label?: string) => {
  if (window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label
    });
  }
};

// Uso
trackEvent('E-commerce', 'add_to_cart', product.name);
trackEvent('E-commerce', 'purchase', `Order ${orderId}`);
```

---

## 🚀 Deploy

### Build Otimizado
```bash
# Gerar build de produção
npm run build

# Analisar bundle size
npm run build -- --analyze
```

### Environment Variables
```env
# .env.production
VITE_API_URL=https://api.compralivre.com
VITE_ANALYTICS_ID=GA-XXXXXXXXX
VITE_SENTRY_DSN=https://...
```

---

## 📝 Conclusão

Este guia demonstra as melhores práticas e padrões implementados no Compra Livre v2.0:

✅ **Arquitetura escalável** com Context API
✅ **TypeScript** para segurança de tipos
✅ **Performance otimizada** com memoization
✅ **UX excepcional** com feedback visual
✅ **Código limpo** e bem documentado
✅ **Preparado para produção**

---

**Desenvolvido com ❤️ por arquitetos de software sênior**
