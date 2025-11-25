/**
 * Hook React para usar a API de forma fácil
 */

import { useState, useEffect } from 'react';
import { api, Product, ProductFilters, ApiResponse } from '../services/api';

/**
 * Hook para buscar produtos
 */
export function useProducts(filters?: ProductFilters) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);

      const response = await api.getProducts(filters);

      if (response.success && response.data) {
        setProducts(response.data);
      } else {
        setError(response.error || 'Erro ao carregar produtos');
      }

      setLoading(false);
    }

    fetchProducts();
  }, [JSON.stringify(filters)]);

  return { products, loading, error };
}

/**
 * Hook para buscar um produto específico
 */
export function useProduct(id: number | null) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setProduct(null);
      setLoading(false);
      return;
    }

    async function fetchProduct() {
      setLoading(true);
      setError(null);

      const response = await api.getProduct(id);

      if (response.success && response.data) {
        setProduct(response.data);
      } else {
        setError(response.error || 'Erro ao carregar produto');
      }

      setLoading(false);
    }

    fetchProduct();
  }, [id]);

  return { product, loading, error };
}

/**
 * Hook para operações de produtos (criar, atualizar, deletar)
 */
export function useProductMutations() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createProduct = async (product: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => {
    setLoading(true);
    setError(null);

    const response = await api.createProduct(product);

    setLoading(false);

    if (!response.success) {
      setError(response.error || 'Erro ao criar produto');
      return null;
    }

    return response.data;
  };

  const updateProduct = async (id: number, product: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>) => {
    setLoading(true);
    setError(null);

    const response = await api.updateProduct(id, product);

    setLoading(false);

    if (!response.success) {
      setError(response.error || 'Erro ao atualizar produto');
      return null;
    }

    return response.data;
  };

  const deleteProduct = async (id: number) => {
    setLoading(true);
    setError(null);

    const response = await api.deleteProduct(id);

    setLoading(false);

    if (!response.success) {
      setError(response.error || 'Erro ao deletar produto');
      return false;
    }

    return true;
  };

  return {
    createProduct,
    updateProduct,
    deleteProduct,
    loading,
    error,
  };
}

/**
 * Hook para buscar categorias
 */
export function useCategories() {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCategories() {
      setLoading(true);
      setError(null);

      const response = await api.getCategories();

      if (response.success && response.data) {
        setCategories(response.data);
      } else {
        setError(response.error || 'Erro ao carregar categorias');
      }

      setLoading(false);
    }

    fetchCategories();
  }, []);

  return { categories, loading, error };
}

/**
 * Hook para verificar status da API
 */
export function useApiHealth() {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    async function checkHealth() {
      const response = await api.healthCheck();

      if (response.success && response.data) {
        setStatus('online');
        setMessage(response.data.message);
      } else {
        setStatus('offline');
        setMessage('API não está respondendo');
      }
    }

    checkHealth();

    // Verificar a cada 30 segundos
    const interval = setInterval(checkHealth, 30000);

    return () => clearInterval(interval);
  }, []);

  return { status, message };
}
