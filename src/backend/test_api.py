"""
Script de teste para a API Compra Livre
Execute: python test_api.py
"""

import requests
import json

BASE_URL = 'http://localhost:5000'


def print_response(title, response):
    """Imprime resposta formatada"""
    print(f"\n{'='*60}")
    print(f"🧪 {title}")
    print('='*60)
    print(f"Status: {response.status_code}")
    try:
        print(json.dumps(response.json(), indent=2, ensure_ascii=False))
    except:
        print(response.text)


def test_health():
    """Testa health check"""
    response = requests.get(f'{BASE_URL}/health')
    print_response('Health Check', response)


def test_listar_produtos():
    """Testa listagem de produtos"""
    response = requests.get(f'{BASE_URL}/produtos')
    print_response('Listar Produtos', response)
    return response.json()


def test_obter_produto(id=1):
    """Testa obter produto específico"""
    response = requests.get(f'{BASE_URL}/produtos/{id}')
    print_response(f'Obter Produto {id}', response)


def test_criar_produto():
    """Testa criação de produto"""
    novo_produto = {
        'nome': 'Produto de Teste',
        'preco': 99.90,
        'descricao': 'Produto criado via API de teste',
        'categoria': 'Teste',
        'imagem': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        'estoque': 100
    }
    
    response = requests.post(
        f'{BASE_URL}/produtos',
        json=novo_produto,
        headers={'Content-Type': 'application/json'}
    )
    print_response('Criar Produto', response)
    
    if response.status_code == 201:
        return response.json()['data']['id']
    return None


def test_atualizar_produto(id):
    """Testa atualização de produto"""
    produto_atualizado = {
        'nome': 'Produto Atualizado',
        'preco': 149.90,
        'descricao': 'Descrição atualizada via API',
        'categoria': 'Teste Atualizado',
        'imagem': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        'estoque': 50
    }
    
    response = requests.put(
        f'{BASE_URL}/produtos/{id}',
        json=produto_atualizado,
        headers={'Content-Type': 'application/json'}
    )
    print_response(f'Atualizar Produto {id}', response)


def test_deletar_produto(id):
    """Testa deleção de produto"""
    response = requests.delete(f'{BASE_URL}/produtos/{id}')
    print_response(f'Deletar Produto {id}', response)


def test_filtrar_produtos():
    """Testa filtros de produtos"""
    # Filtrar por categoria
    response = requests.get(f'{BASE_URL}/produtos?categoria=Eletrônicos')
    print_response('Filtrar por Categoria (Eletrônicos)', response)
    
    # Buscar por nome
    response = requests.get(f'{BASE_URL}/produtos?search=Samsung')
    print_response('Buscar por Nome (Samsung)', response)
    
    # Filtrar por preço
    response = requests.get(f'{BASE_URL}/produtos?min_preco=500&max_preco=2000')
    print_response('Filtrar por Preço (R$ 500-2000)', response)


def test_categorias():
    """Testa listagem de categorias"""
    response = requests.get(f'{BASE_URL}/categorias')
    print_response('Listar Categorias', response)


def run_all_tests():
    """Executa todos os testes"""
    print("\n" + "🚀 INICIANDO TESTES DA API COMPRA LIVRE ".center(60, "="))
    
    try:
        # 1. Health check
        test_health()
        
        # 2. Listar produtos
        test_listar_produtos()
        
        # 3. Obter produto específico
        test_obter_produto(1)
        
        # 4. Criar produto
        novo_id = test_criar_produto()
        
        # 5. Atualizar produto (se foi criado)
        if novo_id:
            test_atualizar_produto(novo_id)
            
            # 6. Deletar produto
            test_deletar_produto(novo_id)
        
        # 7. Testar filtros
        test_filtrar_produtos()
        
        # 8. Listar categorias
        test_categorias()
        
        print("\n" + "✅ TODOS OS TESTES CONCLUÍDOS ".center(60, "="))
        
    except requests.exceptions.ConnectionError:
        print("\n❌ ERRO: Não foi possível conectar à API!")
        print("Certifique-se de que o servidor está rodando:")
        print("   python app.py")
    except Exception as e:
        print(f"\n❌ ERRO: {e}")


if __name__ == '__main__':
    run_all_tests()
