"""
Backend API REST para Compra Livre
Framework: Flask
Banco de Dados: SQLite3 (sem SQLAlchemy)
Gerenciamento de conexão: Flask g object
"""

import sqlite3
import json
from flask import Flask, request, jsonify, g
from flask_cors import CORS
from datetime import datetime
import os

# Configuração da aplicação
app = Flask(__name__)
CORS(app)  # Habilita CORS para aceitar requisições do frontend React

# Configurações
DATABASE = 'compra_livre.db'
app.config['JSON_AS_ASCII'] = False  # Suporte para caracteres UTF-8


# ==================== GERENCIAMENTO DE CONEXÃO ====================

def get_db():
    """
    Obtém a conexão do banco de dados do objeto g do Flask.
    Se não existir, cria uma nova conexão.
    """
    if 'db' not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row  # Permite acessar colunas por nome
    return g.db


@app.teardown_appcontext
def close_db(error):
    """
    Fecha a conexão com o banco de dados após cada requisição.
    Garante que não haja vazamento de conexões.
    """
    db = g.pop('db', None)
    if db is not None:
        db.close()


# ==================== INICIALIZAÇÃO DO BANCO ====================

def init_db():
    """
    Inicializa o banco de dados criando as tabelas necessárias.
    Execute esta função uma vez antes de usar a aplicação.
    """
    db = sqlite3.connect(DATABASE)
    cursor = db.cursor()
    
    # Tabela de produtos
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            preco REAL NOT NULL,
            descricao TEXT,
            categoria TEXT,
            imagem TEXT,
            estoque INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Tabela de usuários
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            senha TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Tabela de pedidos
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS pedidos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            usuario_id INTEGER NOT NULL,
            total REAL NOT NULL,
            status TEXT DEFAULT 'pendente',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
        )
    ''')
    
    # Tabela de itens do pedido
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS itens_pedido (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            pedido_id INTEGER NOT NULL,
            produto_id INTEGER NOT NULL,
            quantidade INTEGER NOT NULL,
            preco_unitario REAL NOT NULL,
            FOREIGN KEY (pedido_id) REFERENCES pedidos (id),
            FOREIGN KEY (produto_id) REFERENCES produtos (id)
        )
    ''')
    
    db.commit()
    db.close()
    print("✅ Banco de dados inicializado com sucesso!")


def seed_db():
    """
    Popula o banco de dados com dados de exemplo.
    """
    db = sqlite3.connect(DATABASE)
    cursor = db.cursor()
    
    # Produtos de exemplo
    produtos_exemplo = [
        ('Smartphone Samsung Galaxy S23', 2999.90, 'Smartphone premium com câmera de 50MP', 'Eletrônicos', 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', 15),
        ('Notebook Dell Inspiron 15', 3499.00, 'Notebook com processador Intel Core i5', 'Eletrônicos', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', 8),
        ('Tênis Nike Air Max', 599.90, 'Tênis esportivo confortável', 'Calçados', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 25),
        ('Livro "Clean Code"', 89.90, 'Guia essencial para programadores', 'Livros', 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 50),
        ('Fone de Ouvido Sony WH-1000XM5', 1899.00, 'Cancelamento de ruído premium', 'Eletrônicos', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 12),
        ('Cafeteira Nespresso', 799.00, 'Prepare cafés especiais em casa', 'Casa e Cozinha', 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400', 20),
        ('Mochila Executiva', 249.90, 'Mochila para notebook até 15.6"', 'Acessórios', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', 30),
        ('Relógio Smartwatch', 899.00, 'Monitore sua saúde e fitness', 'Eletrônicos', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', 18),
    ]
    
    cursor.executemany(
        'INSERT INTO produtos (nome, preco, descricao, categoria, imagem, estoque) VALUES (?, ?, ?, ?, ?, ?)',
        produtos_exemplo
    )
    
    db.commit()
    db.close()
    print("✅ Dados de exemplo inseridos com sucesso!")


# ==================== ROTAS - PRODUTOS ====================

@app.route('/produtos', methods=['GET'])
def listar_produtos():
    """
    GET /produtos
    Lista todos os produtos.
    Query params: categoria, search, min_preco, max_preco
    """
    db = get_db()
    cursor = db.cursor()
    
    # Parâmetros de filtro
    categoria = request.args.get('categoria')
    search = request.args.get('search')
    min_preco = request.args.get('min_preco', type=float)
    max_preco = request.args.get('max_preco', type=float)
    
    # Query base
    query = 'SELECT * FROM produtos WHERE 1=1'
    params = []
    
    # Filtros
    if categoria:
        query += ' AND categoria = ?'
        params.append(categoria)
    
    if search:
        query += ' AND (nome LIKE ? OR descricao LIKE ?)'
        params.extend([f'%{search}%', f'%{search}%'])
    
    if min_preco is not None:
        query += ' AND preco >= ?'
        params.append(min_preco)
    
    if max_preco is not None:
        query += ' AND preco <= ?'
        params.append(max_preco)
    
    query += ' ORDER BY created_at DESC'
    
    cursor.execute(query, params)
    produtos = cursor.fetchall()
    
    # Converter para lista de dicionários
    produtos_list = [dict(produto) for produto in produtos]
    
    return jsonify({
        'success': True,
        'data': produtos_list,
        'total': len(produtos_list)
    }), 200


@app.route('/produtos/<int:id>', methods=['GET'])
def obter_produto(id):
    """
    GET /produtos/<id>
    Obtém um produto específico por ID.
    """
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute('SELECT * FROM produtos WHERE id = ?', (id,))
    produto = cursor.fetchone()
    
    if produto is None:
        return jsonify({
            'success': False,
            'error': 'Produto não encontrado'
        }), 404
    
    return jsonify({
        'success': True,
        'data': dict(produto)
    }), 200


@app.route('/produtos', methods=['POST'])
def criar_produto():
    """
    POST /produtos
    Cria um novo produto.
    Body: { "nome": "...", "preco": 0.0, "descricao": "...", ... }
    """
    dados = request.get_json()
    
    # Validação
    if not dados.get('nome'):
        return jsonify({
            'success': False,
            'error': 'Nome é obrigatório'
        }), 400
    
    if not dados.get('preco'):
        return jsonify({
            'success': False,
            'error': 'Preço é obrigatório'
        }), 400
    
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute('''
        INSERT INTO produtos (nome, preco, descricao, categoria, imagem, estoque)
        VALUES (?, ?, ?, ?, ?, ?)
    ''', (
        dados['nome'],
        dados['preco'],
        dados.get('descricao', ''),
        dados.get('categoria', ''),
        dados.get('imagem', ''),
        dados.get('estoque', 0)
    ))
    
    db.commit()
    produto_id = cursor.lastrowid
    
    # Buscar o produto criado
    cursor.execute('SELECT * FROM produtos WHERE id = ?', (produto_id,))
    produto = cursor.fetchone()
    
    return jsonify({
        'success': True,
        'message': 'Produto criado com sucesso',
        'data': dict(produto)
    }), 201


@app.route('/produtos/<int:id>', methods=['PUT'])
def atualizar_produto(id):
    """
    PUT /produtos/<id>
    Atualiza um produto existente.
    Body: { "nome": "...", "preco": 0.0, ... }
    """
    dados = request.get_json()
    
    db = get_db()
    cursor = db.cursor()
    
    # Verificar se o produto existe
    cursor.execute('SELECT * FROM produtos WHERE id = ?', (id,))
    if cursor.fetchone() is None:
        return jsonify({
            'success': False,
            'error': 'Produto não encontrado'
        }), 404
    
    # Atualizar produto
    cursor.execute('''
        UPDATE produtos 
        SET nome = ?,
            preco = ?,
            descricao = ?,
            categoria = ?,
            imagem = ?,
            estoque = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    ''', (
        dados.get('nome'),
        dados.get('preco'),
        dados.get('descricao', ''),
        dados.get('categoria', ''),
        dados.get('imagem', ''),
        dados.get('estoque', 0),
        id
    ))
    
    db.commit()
    
    # Buscar produto atualizado
    cursor.execute('SELECT * FROM produtos WHERE id = ?', (id,))
    produto = cursor.fetchone()
    
    return jsonify({
        'success': True,
        'message': 'Produto atualizado com sucesso',
        'data': dict(produto)
    }), 200


@app.route('/produtos/<int:id>', methods=['DELETE'])
def deletar_produto(id):
    """
    DELETE /produtos/<id>
    Deleta um produto.
    """
    db = get_db()
    cursor = db.cursor()
    
    # Verificar se o produto existe
    cursor.execute('SELECT * FROM produtos WHERE id = ?', (id,))
    if cursor.fetchone() is None:
        return jsonify({
            'success': False,
            'error': 'Produto não encontrado'
        }), 404
    
    # Deletar produto
    cursor.execute('DELETE FROM produtos WHERE id = ?', (id,))
    db.commit()
    
    return jsonify({
        'success': True,
        'message': 'Produto deletado com sucesso'
    }), 200


# ==================== ROTAS AUXILIARES ====================

@app.route('/categorias', methods=['GET'])
def listar_categorias():
    """
    GET /categorias
    Lista todas as categorias disponíveis.
    """
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute('SELECT DISTINCT categoria FROM produtos WHERE categoria IS NOT NULL AND categoria != ""')
    categorias = [row[0] for row in cursor.fetchall()]
    
    return jsonify({
        'success': True,
        'data': categorias
    }), 200


@app.route('/health', methods=['GET'])
def health_check():
    """
    GET /health
    Verifica se a API está funcionando.
    """
    return jsonify({
        'status': 'ok',
        'message': 'API Compra Livre está funcionando!',
        'database': 'connected' if os.path.exists(DATABASE) else 'not found'
    }), 200


# ==================== EXECUÇÃO ====================

if __name__ == '__main__':
    # Verificar se o banco de dados existe
    if not os.path.exists(DATABASE):
        print("🔧 Banco de dados não encontrado. Inicializando...")
        init_db()
        
        # Perguntar se deseja popular com dados de exemplo
        resposta = input("Deseja popular o banco com dados de exemplo? (s/n): ")
        if resposta.lower() == 's':
            seed_db()
    
    print("\n" + "="*60)
    print("🚀 Iniciando API Compra Livre")
    print("="*60)
    print("📍 URL: http://localhost:5000")
    print("📚 Documentação:")
    print("   GET    /produtos          - Lista todos os produtos")
    print("   GET    /produtos/<id>     - Obtém um produto")
    print("   POST   /produtos          - Cria um produto")
    print("   PUT    /produtos/<id>     - Atualiza um produto")
    print("   DELETE /produtos/<id>     - Deleta um produto")
    print("   GET    /categorias        - Lista categorias")
    print("   GET    /health            - Status da API")
    print("="*60 + "\n")
    
    # Iniciar servidor
    app.run(debug=True, port=5000, host='0.0.0.0')
