/**
 * Serviço de API para integração com backend Flask
 * Backend: http://localhost:5000
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  total?: number;
}

interface Product {
  id: number;
  nome: string;
  preco: number;
  descricao?: string;
  categoria?: string;
  imagem?: string;
  estoque?: number;
  created_at?: string;
  updated_at?: string;
}

interface ProductFilters {
  categoria?: string;
  search?: string;
  min_preco?: number;
  max_preco?: number;
}

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  /**
   * Faz requisição para a API
   */
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro na requisição');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
      };
    }
  }

  // ==================== PRODUTOS ====================

  /**
   * Lista todos os produtos com filtros opcionais
   */
  async getProducts(filters?: ProductFilters): Promise<ApiResponse<Product[]>> {
    const params = new URLSearchParams();

    if (filters?.categoria) params.append('categoria', filters.categoria);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.min_preco) params.append('min_preco', filters.min_preco.toString());
    if (filters?.max_preco) params.append('max_preco', filters.max_preco.toString());

    const queryString = params.toString();
    const endpoint = queryString ? `/produtos?${queryString}` : '/produtos';

    return this.request<Product[]>(endpoint);
  }

  /**
   * Obtém um produto específico por ID
   */
  async getProduct(id: number): Promise<ApiResponse<Product>> {
    return this.request<Product>(`/produtos/${id}`);
  }

  /**
   * Cria um novo produto
   */
  async createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<Product>> {
    return this.request<Product>('/produtos', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  }

  /**
   * Atualiza um produto existente
   */
  async updateProduct(
    id: number,
    product: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>
  ): Promise<ApiResponse<Product>> {
    return this.request<Product>(`/produtos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  }

  /**
   * Deleta um produto
   */
  async deleteProduct(id: number): Promise<ApiResponse<null>> {
    return this.request<null>(`/produtos/${id}`, {
      method: 'DELETE',
    });
  }

  // ==================== CATEGORIAS ====================

  /**
   * Lista todas as categorias disponíveis
   */
  async getCategories(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/categorias');
  }

  // ==================== HEALTH CHECK ====================

  /**
   * Verifica se a API está funcionando
   */
  async healthCheck(): Promise<ApiResponse<{ status: string; message: string; database: string }>> {
    return this.request('/health');
  }
}

// Instância única do serviço
export const api = new ApiService(API_BASE_URL);

// Exportar tipos
export type { Product, ProductFilters, ApiResponse };
