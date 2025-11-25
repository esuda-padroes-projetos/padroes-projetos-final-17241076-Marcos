# ⚡ Quick Start - Backend Flask

Comece a usar o backend em **3 minutos**!

---

## 🚀 Passo 1: Instalar (1 min)

```bash
cd backend

# Criar ambiente virtual
python3 -m venv venv

# Ativar
source venv/bin/activate  # Mac/Linux
# ou
venv\Scripts\activate     # Windows

# Instalar
pip install -r requirements.txt
```

---

## 🎯 Passo 2: Rodar (30 seg)

```bash
python app.py
```

**Primeira execução:**
- Banco de dados será criado automaticamente
- Digite `s` quando perguntar se quer dados de exemplo
- Aguarde inicialização

**Saída esperada:**
```
✅ Banco de dados inicializado com sucesso!
✅ Dados de exemplo inseridos com sucesso!

============================================================
🚀 Iniciando API Compra Livre
============================================================
📍 URL: http://localhost:5000
📚 Documentação:
   GET    /produtos          - Lista todos os produtos
   ...
============================================================
```

---

## ✅ Passo 3: Testar (30 seg)

### Opção A: Browser

Abra no navegador:
```
http://localhost:5000/produtos
```

### Opção B: cURL

```bash
curl http://localhost:5000/produtos
```

### Opção C: Script Python

```bash
# Em outro terminal
cd backend
python test_api.py
```

---

## 🎉 Pronto!

Sua API está rodando e pronta para uso!

### Endpoints Disponíveis:

```
✅ GET    http://localhost:5000/produtos
✅ GET    http://localhost:5000/produtos/1
✅ POST   http://localhost:5000/produtos
✅ PUT    http://localhost:5000/produtos/1
✅ DELETE http://localhost:5000/produtos/1
✅ GET    http://localhost:5000/categorias
✅ GET    http://localhost:5000/health
```

---

## 💡 Usar no React

### 1. Instalar dependências do frontend (se ainda não fez)

```bash
# Na raiz do projeto (fora da pasta backend)
npm install
```

### 2. Usar nos componentes

```tsx
import { useProducts } from './hooks/useApi';

function MyComponent() {
  const { products, loading } = useProducts();

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      {products.map(p => (
        <div key={p.id}>
          <h3>{p.nome}</h3>
          <p>R$ {p.preco}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## 🔥 Comandos Úteis

```bash
# Rodar backend
python app.py

# Testar API
python test_api.py

# Resetar banco de dados
rm compra_livre.db
python app.py

# Ver produtos no terminal
curl http://localhost:5000/produtos | python -m json.tool

# Criar produto via terminal
curl -X POST http://localhost:5000/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teste","preco":99.90}'
```

---

## ⚠️ Troubleshooting

### Erro: "Port 5000 already in use"

```bash
# Matar processo na porta 5000
# Mac/Linux
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID [numero_do_PID] /F
```

### Erro: "ModuleNotFoundError: No module named 'flask'"

```bash
# Ativar ambiente virtual primeiro
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows

# Reinstalar
pip install -r requirements.txt
```

### Erro de CORS no frontend

**Solução:** O CORS já está habilitado! Se ainda der erro:

```python
# Em app.py, linha 11
CORS(app, origins=['http://localhost:5173'])  # Sua porta do frontend
```

---

## 📖 Documentação Completa

- **README.md** - Documentação completa da API
- **EXEMPLO_USO.md** - Exemplos práticos com React
- **test_api.py** - Script de teste automatizado

---

## 🎯 Próximos Passos

1. ✅ Backend rodando
2. 🔲 Ler **EXEMPLO_USO.md**
3. 🔲 Integrar com componentes React
4. 🔲 Testar criação de produtos
5. 🔲 Personalizar conforme necessidade

---

**⚡ Em 3 minutos você tem um backend completo funcionando!**

```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python app.py
```

🎉 **Sucesso!**
