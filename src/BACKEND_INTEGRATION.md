# 🔗 Integração Backend + Frontend - Compra Livre

Guia completo de como integrar o backend Flask com o frontend React.

---

## 📁 Estrutura do Projeto

```
compra-livre/
├── backend/                    # 🐍 Backend Python Flask
│   ├── app.py                 # ⭐ API REST completa
│   ├── requirements.txt       # Dependências Python
│   ├── test_api.py           # Testes automatizados
│   ├── README.md             # Documentação completa
│   ├── QUICK_START.md        # Início rápido
│   ├── EXEMPLO_USO.md        # Exemplos práticos
│   └── .env.example          # Configuração
│
├── services/                   # ⚛️ Serviços React
│   └── api.ts                # ⭐ Cliente da API
│
├── hooks/                      # ⚛️ Hooks React
│   ├── useApi.ts             # ⭐ Hooks para usar a API
│   └── useLocalStorage.ts
│
├── components/                 # ⚛️ Componentes React
│   ├── pages/                # Páginas
│   ├── features/             # Features
│   └── ui/                   # UI Components
│
└── ... (resto do projeto React)
```

---

## ⚡ Quick Start

### 1. Backend (Terminal 1)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

✅ Backend rodando em: **http://localhost:5000**

### 2. Frontend (Terminal 2)

```bash
npm install
npm run dev
```

✅ Frontend rodando em: **http://localhost:5173**

---

## 🎯 Como Funciona

### Backend Flask → Frontend React

```
┌─────────────────┐         ┌─────────────────┐
│  Frontend React │  HTTP   │  Backend Flask  │
│  (Port 5173)   │ ◄─────► │  (Port 5000)   │
│                 │  JSON   │                 │
│  - Components   │         │  - API REST     │
│  - Hooks        │         │  - SQLite DB    │
│  - Services     │         │  - CRUD         │
└─────────────────┘         └─────────────────┘
```

---

## 📦 Arquivos Criados

### Backend (`/backend/`)

| Arquivo | Descrição |
|---------|-----------|
| **app.py** | API REST completa com Flask + SQLite |
| **requirements.txt** | Flask==3.0.0, flask-cors==4.0.0 |
| **test_api.py** | Testes automatizados da API |
| **README.md** | Documentação completa |
| **QUICK_START.md** | Início rápido (3 minutos) |
| **EXEMPLO_USO.md** | Exemplos práticos com React |

### Frontend

| Arquivo | Descrição |
|---------|-----------|
| **/services/api.ts** | Cliente da API (fetch wrapper) |
| **/hooks/useApi.ts** | Hooks React para usar a API |

---

## 🔥 Endpoints da API

```http
GET    /produtos              # Lista produtos (com filtros)
GET    /produtos/<id>         # Busca produto por ID
POST   /produtos              # Cria novo produto
PUT    /produtos/<id>         # Atualiza produto
DELETE /produtos/<id>         # Deleta produto
GET    /categorias            # Lista categorias
GET    /health                # Status da API
```

---

## 💻 Exemplos de Uso

### 1. Listar Produtos

```tsx
import { useProducts } from '../hooks/useApi';

function ProductList() {
  const { products, loading, error } = useProducts();

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div className="grid grid-cols-3 gap-6">
      {products.map(product => (
        <div key={product.id} className="border p-4 rounded">
          <img src={product.imagem} alt={product.nome} />
          <h3>{product.nome}</h3>
          <p>R$ {product.preco.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}
```

### 2. Filtrar Produtos

```tsx
import { useState } from 'react';
import { useProducts } from '../hooks/useApi';

function FilteredProducts() {
  const [filters, setFilters] = useState({
    categoria: 'Eletrônicos',
    min_preco: 100,
    max_preco: 2000
  });

  const { products, loading } = useProducts(filters);

  return (
    <div>
      {/* Filtros */}
      <select onChange={e => setFilters({...filters, categoria: e.target.value})}>
        <option>Eletrônicos</option>
        <option>Livros</option>
      </select>

      {/* Lista */}
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
```

### 3. Criar Produto

```tsx
import { useProductMutations } from '../hooks/useApi';
import { toast } from 'sonner';

function CreateProduct() {
  const { createProduct } = useProductMutations();

  const handleSubmit = async (data) => {
    const product = await createProduct({
      nome: data.nome,
      preco: data.preco,
      descricao: data.descricao,
      categoria: data.categoria,
      estoque: data.estoque
    });

    if (product) {
      toast.success('Produto criado!');
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

---

## 🔧 Configuração

### Frontend (`.env`)

```env
VITE_API_URL=http://localhost:5000
```

### Backend (variáveis em `app.py`)

```python
DATABASE = 'compra_livre.db'
app.config['JSON_AS_ASCII'] = False
CORS(app)  # CORS habilitado
```

---

## 📊 Fluxo de Dados

### Listar Produtos

```
1. Componente React usa useProducts()
   ↓
2. Hook chama api.getProducts()
   ↓
3. Serviço faz fetch('/produtos')
   ↓
4. Backend Flask processa
   ↓
5. SQLite retorna dados
   ↓
6. Flask retorna JSON
   ↓
7. Hook atualiza estado
   ↓
8. Componente re-renderiza
```

---

## 🧪 Testar Integração

### 1. Backend Health Check

```bash
curl http://localhost:5000/health
```

Resposta esperada:
```json
{
  "status": "ok",
  "message": "API Compra Livre está funcionando!",
  "database": "connected"
}
```

### 2. Listar Produtos

```bash
curl http://localhost:5000/produtos
```

### 3. No React

```tsx
// Console do navegador
import { api } from './services/api';

api.getProducts().then(console.log);
```

---

## 🎨 Estrutura do Banco de Dados

```sql
CREATE TABLE produtos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  preco REAL NOT NULL,
  descricao TEXT,
  categoria TEXT,
  imagem TEXT,
  estoque INTEGER DEFAULT 0,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

**Produtos de exemplo incluídos:**
- 8 produtos variados (Eletrônicos, Livros, Calçados, etc.)
- Com imagens do Unsplash
- Preços realistas
- Estoque configurado

---

## 🚀 Deploy (Futuro)

### Backend

**Opções:**
- Heroku (Python)
- PythonAnywhere
- Railway
- Render

### Frontend

**Opções:**
- Vercel
- Netlify
- Cloudflare Pages

**Importante:** Atualizar `VITE_API_URL` para URL de produção!

---

## 📚 Documentação Completa

### Backend
- **QUICK_START.md** - Começar em 3 minutos
- **README.md** - Documentação completa da API
- **EXEMPLO_USO.md** - Exemplos práticos

### Arquivos Código
- **app.py** - API completa comentada
- **services/api.ts** - Cliente HTTP
- **hooks/useApi.ts** - Hooks React

---

## ✅ Checklist de Integração

### Backend
- [x] Flask instalado
- [x] SQLite configurado
- [x] CORS habilitado
- [x] Endpoints CRUD funcionando
- [x] Dados de exemplo
- [x] Testes automatizados

### Frontend
- [x] Serviço de API criado
- [x] Hooks customizados
- [x] TypeScript types
- [x] Error handling
- [x] Loading states
- [ ] Integrar com páginas existentes

---

## 🎯 Próximos Passos

1. ✅ **Backend funcionando**
2. ✅ **Hooks React criados**
3. 🔲 **Integrar ProductsPage com API real**
4. 🔲 **Substituir dados mock por API**
5. 🔲 **Adicionar autenticação**
6. 🔲 **Sistema de pedidos**
7. 🔲 **Deploy**

---

## 💡 Dicas

### Performance
- Use `useEffect` com dependências corretas
- Implemente debounce para busca
- Cache de dados quando apropriado

### UX
- Sempre mostre loading states
- Trate erros de forma amigável
- Use toast para feedback

### Segurança
- Valide dados no backend
- Sanitize inputs
- Use HTTPS em produção
- Implemente rate limiting

---

## 🐛 Troubleshooting

### CORS Error
```python
# Em app.py
CORS(app, origins=['http://localhost:5173'])
```

### API não responde
```bash
# Verificar se backend está rodando
curl http://localhost:5000/health
```

### Port em uso
```bash
# Matar processo na porta 5000
lsof -ti:5000 | xargs kill -9  # Mac/Linux
```

---

## 📞 Comandos Rápidos

```bash
# Iniciar backend
cd backend && source venv/bin/activate && python app.py

# Testar API
cd backend && python test_api.py

# Resetar banco
rm backend/compra_livre.db && cd backend && python app.py

# Ver logs
curl http://localhost:5000/produtos | python -m json.tool
```

---

## 🎉 Resultado Final

```
✅ Backend Flask funcionando
✅ SQLite com produtos
✅ API REST completa
✅ CORS configurado
✅ Hooks React prontos
✅ TypeScript types
✅ Error handling
✅ Loading states
✅ Documentação completa

🚀 PRONTO PARA INTEGRAÇÃO!
```

---

**Para começar agora:**

```bash
# Terminal 1
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py

# Terminal 2
npm run dev
```

**Depois leia:** `backend/EXEMPLO_USO.md` para ver exemplos práticos! 📖
