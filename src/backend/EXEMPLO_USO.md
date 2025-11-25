# 📖 Exemplos de Uso - Backend + Frontend

Guia completo de como usar a API Flask com React.

---

## 🚀 Configuração Inicial

### 1. Backend (Terminal 1)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate     # Windows

pip install -r requirements.txt
python app.py
```

**Backend rodando em:** `http://localhost:5000`

### 2. Frontend (Terminal 2)

O frontend React já está configurado!

---

## 💻 Exemplos React

### Exemplo 1: Listar Produtos

```tsx
import { useProducts } from '../hooks/useApi';
import { Card } from '../components/ui/card';

function ProductList() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro: {error}</p>;

  return (
    <div className="grid grid-cols-3 gap-6">
      {products.map(product => (
        <Card key={product.id}>
          <img src={product.imagem} alt={product.nome} />
          <h3>{product.nome}</h3>
          <p>R$ {product.preco.toFixed(2)}</p>
          <p>{product.descricao}</p>
        </Card>
      ))}
    </div>
  );
}
```

### Exemplo 2: Filtrar Produtos

```tsx
import { useState } from 'react';
import { useProducts } from '../hooks/useApi';

function FilteredProducts() {
  const [filters, setFilters] = useState({
    categoria: '',
    search: '',
    min_preco: undefined,
    max_preco: undefined
  });

  const { products, loading } = useProducts(filters);

  return (
    <div>
      {/* Filtros */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Buscar..."
          onChange={e => setFilters({ ...filters, search: e.target.value })}
        />
        
        <select onChange={e => setFilters({ ...filters, categoria: e.target.value })}>
          <option value="">Todas categorias</option>
          <option value="Eletrônicos">Eletrônicos</option>
          <option value="Livros">Livros</option>
        </select>

        <input
          type="number"
          placeholder="Preço mín"
          onChange={e => setFilters({ ...filters, min_preco: Number(e.target.value) })}
        />

        <input
          type="number"
          placeholder="Preço máx"
          onChange={e => setFilters({ ...filters, max_preco: Number(e.target.value) })}
        />
      </div>

      {/* Produtos */}
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
```

### Exemplo 3: Detalhes do Produto

```tsx
import { useProduct } from '../hooks/useApi';
import { useParams } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const { product, loading, error } = useProduct(Number(id));

  if (loading) return <p>Carregando...</p>;
  if (error || !product) return <p>Produto não encontrado</p>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="grid md:grid-cols-2 gap-8">
        <img 
          src={product.imagem} 
          alt={product.nome}
          className="w-full rounded-xl"
        />
        
        <div>
          <h1 className="text-3xl mb-4">{product.nome}</h1>
          <p className="text-2xl text-[#b8002d] mb-4">
            R$ {product.preco.toFixed(2)}
          </p>
          <p className="text-gray-600 mb-4">{product.descricao}</p>
          <p className="text-sm text-gray-500">
            Categoria: {product.categoria}
          </p>
          <p className="text-sm text-gray-500">
            Em estoque: {product.estoque} unidades
          </p>
          
          <button className="mt-6 bg-[#002244] text-white px-8 py-3 rounded-lg">
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
}
```

### Exemplo 4: Criar Produto (Admin)

```tsx
import { useState } from 'react';
import { useProductMutations } from '../hooks/useApi';
import { toast } from 'sonner';

function CreateProduct() {
  const { createProduct, loading } = useProductMutations();
  const [formData, setFormData] = useState({
    nome: '',
    preco: 0,
    descricao: '',
    categoria: '',
    imagem: '',
    estoque: 0
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const product = await createProduct(formData);

    if (product) {
      toast.success('Produto criado com sucesso!');
      // Limpar formulário
      setFormData({
        nome: '',
        preco: 0,
        descricao: '',
        categoria: '',
        imagem: '',
        estoque: 0
      });
    } else {
      toast.error('Erro ao criar produto');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-8">
      <h2 className="text-2xl mb-6">Criar Novo Produto</h2>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Nome do produto"
          value={formData.nome}
          onChange={e => setFormData({ ...formData, nome: e.target.value })}
          className="w-full p-3 border rounded"
          required
        />

        <input
          type="number"
          step="0.01"
          placeholder="Preço"
          value={formData.preco}
          onChange={e => setFormData({ ...formData, preco: Number(e.target.value) })}
          className="w-full p-3 border rounded"
          required
        />

        <textarea
          placeholder="Descrição"
          value={formData.descricao}
          onChange={e => setFormData({ ...formData, descricao: e.target.value })}
          className="w-full p-3 border rounded"
          rows={4}
        />

        <input
          type="text"
          placeholder="Categoria"
          value={formData.categoria}
          onChange={e => setFormData({ ...formData, categoria: e.target.value })}
          className="w-full p-3 border rounded"
        />

        <input
          type="text"
          placeholder="URL da imagem"
          value={formData.imagem}
          onChange={e => setFormData({ ...formData, imagem: e.target.value })}
          className="w-full p-3 border rounded"
        />

        <input
          type="number"
          placeholder="Estoque"
          value={formData.estoque}
          onChange={e => setFormData({ ...formData, estoque: Number(e.target.value) })}
          className="w-full p-3 border rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#002244] text-white py-3 rounded-lg disabled:opacity-50"
        >
          {loading ? 'Criando...' : 'Criar Produto'}
        </button>
      </div>
    </form>
  );
}
```

### Exemplo 5: Atualizar e Deletar

```tsx
import { useProductMutations } from '../hooks/useApi';
import { toast } from 'sonner';

function ProductActions({ product }: { product: Product }) {
  const { updateProduct, deleteProduct, loading } = useProductMutations();

  const handleUpdate = async () => {
    const updated = await updateProduct(product.id, {
      preco: product.preco * 0.9  // 10% de desconto
    });

    if (updated) {
      toast.success('Preço atualizado!');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Tem certeza que deseja deletar este produto?')) return;

    const success = await deleteProduct(product.id);

    if (success) {
      toast.success('Produto deletado!');
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleUpdate}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Aplicar Desconto
      </button>

      <button
        onClick={handleDelete}
        disabled={loading}
        className="px-4 py-2 bg-red-600 text-white rounded"
      >
        Deletar
      </button>
    </div>
  );
}
```

### Exemplo 6: Status da API

```tsx
import { useApiHealth } from '../hooks/useApi';

function ApiStatus() {
  const { status, message } = useApiHealth();

  return (
    <div className={`p-4 rounded ${
      status === 'online' ? 'bg-green-100 text-green-800' :
      status === 'offline' ? 'bg-red-100 text-red-800' :
      'bg-yellow-100 text-yellow-800'
    }`}>
      <p>API Status: {status}</p>
      <p>{message}</p>
    </div>
  );
}
```

### Exemplo 7: Categorias

```tsx
import { useCategories } from '../hooks/useApi';

function CategoryFilter() {
  const { categories, loading } = useCategories();

  if (loading) return <p>Carregando categorias...</p>;

  return (
    <div className="flex gap-2">
      {categories.map(category => (
        <button
          key={category}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          {category}
        </button>
      ))}
    </div>
  );
}
```

---

## 🔧 Configuração Avançada

### Variáveis de Ambiente

Crie `.env` na raiz do projeto React:

```env
VITE_API_URL=http://localhost:5000
```

### CORS em Produção

No backend `app.py`, configure CORS para produção:

```python
CORS(app, origins=['https://seusite.com'])
```

---

## 🧪 Testando

### 1. Teste Manual

```bash
# Terminal 1: Backend
cd backend
python app.py

# Terminal 2: Teste
cd backend
python test_api.py
```

### 2. Teste no Browser

```javascript
// Console do navegador
fetch('http://localhost:5000/produtos')
  .then(r => r.json())
  .then(console.log)
```

---

## 📝 Dicas

1. **Use os hooks customizados** - Eles já têm loading e error handling
2. **Toast para feedback** - Use `sonner` para notificações
3. **Validação** - Valide dados antes de enviar
4. **Loading states** - Sempre mostre feedback visual
5. **Error handling** - Trate erros de forma amigável

---

## 🎯 Próximos Passos

1. ✅ Backend funcionando
2. ✅ Hooks React criados
3. ✅ Serviço de API configurado
4. 🔲 Integrar com páginas existentes
5. 🔲 Adicionar autenticação
6. 🔲 Implementar carrinho real
7. 🔲 Sistema de pedidos

---

**✅ Tudo pronto para integração!**
