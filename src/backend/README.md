# 🐍 Backend API - Compra Livre

Backend completo em Python Flask com SQLite3 para o e-commerce Compra Livre.

---

## 📦 Tecnologias

- **Flask 3.0.0** - Framework web minimalista
- **SQLite3** - Banco de dados (biblioteca padrão do Python)
- **Flask-CORS** - Suporte para requisições do frontend React
- **Python 3.8+** - Linguagem

---

## 🚀 Como Executar

### 1. Criar ambiente virtual

```bash
# Linux/Mac
python3 -m venv venv
source venv/bin/activate

# Windows
python -m venv venv
venv\Scripts\activate
```

### 2. Instalar dependências

```bash
pip install -r requirements.txt
```

### 3. Executar a aplicação

```bash
python app.py
```

Na primeira execução, o banco de dados será criado automaticamente e você será perguntado se deseja popular com dados de exemplo.

### 4. Acessar a API

```
http://localhost:5000
```

---

## 📚 Documentação da API

### **Health Check**

```http
GET /health
```

**Resposta:**
```json
{
  "status": "ok",
  "message": "API Compra Livre está funcionando!",
  "database": "connected"
}
```

---

### **Listar Produtos**

```http
GET /produtos
```

**Query Parameters (opcionais):**
- `categoria` - Filtrar por categoria
- `search` - Buscar por nome ou descrição
- `min_preco` - Preço mínimo
- `max_preco` - Preço máximo

**Exemplos:**
```bash
# Todos os produtos
curl http://localhost:5000/produtos

# Produtos de eletrônicos
curl http://localhost:5000/produtos?categoria=Eletrônicos

# Buscar por nome
curl http://localhost:5000/produtos?search=Samsung

# Filtrar por preço
curl http://localhost:5000/produtos?min_preco=100&max_preco=1000
```

**Resposta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nome": "Smartphone Samsung Galaxy S23",
      "preco": 2999.90,
      "descricao": "Smartphone premium com câmera de 50MP",
      "categoria": "Eletrônicos",
      "imagem": "https://...",
      "estoque": 15,
      "created_at": "2025-01-15 10:30:00",
      "updated_at": "2025-01-15 10:30:00"
    }
  ],
  "total": 1
}
```

---

### **Obter Produto por ID**

```http
GET /produtos/<id>
```

**Exemplo:**
```bash
curl http://localhost:5000/produtos/1
```

**Resposta:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nome": "Smartphone Samsung Galaxy S23",
    "preco": 2999.90,
    "descricao": "Smartphone premium",
    "categoria": "Eletrônicos",
    "imagem": "https://...",
    "estoque": 15
  }
}
```

---

### **Criar Produto**

```http
POST /produtos
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "Novo Produto",
  "preco": 199.90,
  "descricao": "Descrição do produto",
  "categoria": "Eletrônicos",
  "imagem": "https://...",
  "estoque": 10
}
```

**Exemplo:**
```bash
curl -X POST http://localhost:5000/produtos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Mouse Gamer",
    "preco": 149.90,
    "descricao": "Mouse com RGB",
    "categoria": "Periféricos",
    "estoque": 20
  }'
```

**Resposta:**
```json
{
  "success": true,
  "message": "Produto criado com sucesso",
  "data": {
    "id": 9,
    "nome": "Mouse Gamer",
    "preco": 149.90,
    "...": "..."
  }
}
```

---

### **Atualizar Produto**

```http
PUT /produtos/<id>
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "Produto Atualizado",
  "preco": 299.90,
  "descricao": "Nova descrição",
  "categoria": "Categoria",
  "imagem": "https://...",
  "estoque": 5
}
```

**Exemplo:**
```bash
curl -X PUT http://localhost:5000/produtos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Smartphone Samsung Galaxy S23 Ultra",
    "preco": 3499.90,
    "descricao": "Versão Ultra",
    "categoria": "Eletrônicos",
    "estoque": 10
  }'
```

**Resposta:**
```json
{
  "success": true,
  "message": "Produto atualizado com sucesso",
  "data": { "..." }
}
```

---

### **Deletar Produto**

```http
DELETE /produtos/<id>
```

**Exemplo:**
```bash
curl -X DELETE http://localhost:5000/produtos/1
```

**Resposta:**
```json
{
  "success": true,
  "message": "Produto deletado com sucesso"
}
```

---

### **Listar Categorias**

```http
GET /categorias
```

**Exemplo:**
```bash
curl http://localhost:5000/categorias
```

**Resposta:**
```json
{
  "success": true,
  "data": ["Eletrônicos", "Calçados", "Livros", "Casa e Cozinha"]
}
```

---

## 🗄️ Estrutura do Banco de Dados

### Tabela: `produtos`

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | INTEGER | Chave primária (auto-incremento) |
| nome | TEXT | Nome do produto (obrigatório) |
| preco | REAL | Preço do produto (obrigatório) |
| descricao | TEXT | Descrição do produto |
| categoria | TEXT | Categoria do produto |
| imagem | TEXT | URL da imagem |
| estoque | INTEGER | Quantidade em estoque |
| created_at | TIMESTAMP | Data de criação |
| updated_at | TIMESTAMP | Data da última atualização |

---

## 🔧 Funcionalidades Técnicas

### **Gerenciamento de Conexão com `g`**

O backend usa o objeto `g` do Flask para gerenciar conexões de forma segura:

```python
def get_db():
    """Obtém conexão do objeto g"""
    if 'db' not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row
    return g.db

@app.teardown_appcontext
def close_db(error):
    """Fecha conexão após cada requisição"""
    db = g.pop('db', None)
    if db is not None:
        db.close()
```

### **Inicialização do Banco**

```python
def init_db():
    """Cria as tabelas do banco de dados"""
    # Cria tabelas: produtos, usuarios, pedidos, itens_pedido
```

### **Popular com Dados de Exemplo**

```python
def seed_db():
    """Insere produtos de exemplo"""
    # Insere 8 produtos variados
```

---

## 🧪 Testando a API

### Usando Python (requests)

```python
import requests

# Listar produtos
response = requests.get('http://localhost:5000/produtos')
print(response.json())

# Criar produto
novo_produto = {
    'nome': 'Teclado Mecânico',
    'preco': 399.90,
    'categoria': 'Periféricos',
    'estoque': 15
}
response = requests.post('http://localhost:5000/produtos', json=novo_produto)
print(response.json())
```

### Usando JavaScript (fetch)

```javascript
// Listar produtos
fetch('http://localhost:5000/produtos')
  .then(res => res.json())
  .then(data => console.log(data));

// Criar produto
fetch('http://localhost:5000/produtos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nome: 'Teclado Mecânico',
    preco: 399.90,
    categoria: 'Periféricos',
    estoque: 15
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

---

## 🔌 Integração com Frontend React

### 1. Criar serviço de API

Crie `/services/api.ts` no frontend:

```typescript
const API_URL = 'http://localhost:5000';

export const api = {
  // Listar produtos
  getProducts: async (filters?: any) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_URL}/produtos?${params}`);
    return response.json();
  },

  // Obter produto
  getProduct: async (id: number) => {
    const response = await fetch(`${API_URL}/produtos/${id}`);
    return response.json();
  },

  // Criar produto
  createProduct: async (product: any) => {
    const response = await fetch(`${API_URL}/produtos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    return response.json();
  },

  // Atualizar produto
  updateProduct: async (id: number, product: any) => {
    const response = await fetch(`${API_URL}/produtos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    return response.json();
  },

  // Deletar produto
  deleteProduct: async (id: number) => {
    const response = await fetch(`${API_URL}/produtos/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }
};
```

### 2. Usar no componente React

```tsx
import { useEffect, useState } from 'react';
import { api } from '../services/api';

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.getProducts().then(res => {
      if (res.success) {
        setProducts(res.data);
      }
    });
  }, []);

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.nome}</h3>
          <p>R$ {product.preco}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## 📁 Estrutura de Arquivos

```
backend/
├── app.py              # Aplicação Flask completa
├── requirements.txt    # Dependências Python
├── README.md          # Esta documentação
└── compra_livre.db    # Banco SQLite (criado automaticamente)
```

---

## 🛡️ Tratamento de Erros

A API retorna respostas consistentes:

**Sucesso:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Erro:**
```json
{
  "success": false,
  "error": "Mensagem de erro"
}
```

**Códigos HTTP:**
- `200` - Sucesso
- `201` - Criado com sucesso
- `400` - Erro de validação
- `404` - Não encontrado
- `500` - Erro interno

---

## 🔐 Segurança (Para Produção)

Este é um exemplo de desenvolvimento. Para produção:

1. **Adicione autenticação JWT**
2. **Use variáveis de ambiente**
3. **Adicione validação de dados**
4. **Use HTTPS**
5. **Limite rate limiting**
6. **Sanitize inputs**

---

## 📝 Comandos Úteis

```bash
# Ativar ambiente virtual
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

# Instalar dependências
pip install -r requirements.txt

# Executar aplicação
python app.py

# Resetar banco de dados
rm compra_livre.db
python app.py

# Testar health check
curl http://localhost:5000/health
```

---

## 🎯 Próximos Passos

- [ ] Adicionar autenticação de usuários
- [ ] Implementar sistema de pedidos
- [ ] Adicionar upload de imagens
- [ ] Criar endpoint de busca avançada
- [ ] Implementar carrinho de compras
- [ ] Adicionar sistema de reviews
- [ ] Criar painel administrativo

---

## 📞 Suporte

**Backend:** Flask + SQLite3
**Frontend:** React + TypeScript
**CORS:** Habilitado para desenvolvimento

---

**✅ Backend completo e funcional para o Compra Livre!**
