import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, Order, WishlistItem, PageType, FilterOptions } from '../types';
import { toast } from 'sonner';

interface AppContextType {
  // User
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (name: string, email: string, password: string) => void;

  // Navigation
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  selectedProductId: number | null;
  setSelectedProductId: (id: number | null) => void;

  // Cart
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getCartTotal: () => number;

  // Wishlist
  wishlist: WishlistItem[];
  addToWishlist: (productId: number) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;

  // Orders
  orders: Order[];
  createOrder: () => void;

  // Filters
  filters: FilterOptions;
  setFilters: (filters: Partial<FilterOptions>) => void;
  resetFilters: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_FILTERS: FilterOptions = {
  category: 'all',
  minPrice: 0,
  maxPrice: 10000,
  sortBy: 'name',
  searchQuery: ''
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [filters, setFiltersState] = useState<FilterOptions>(DEFAULT_FILTERS);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');
    const savedOrders = localStorage.getItem('orders');
    const savedLoggedIn = localStorage.getItem('isLoggedIn');

    if (savedLoggedIn === 'true' && savedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(savedUser));
    }

    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }

    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Save orders to localStorage
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // User actions
  const login = (email: string, password: string) => {
    // Mock login - in production, this would call an API
    const mockUser: User = {
      id: '1',
      name: email.split('@')[0],
      email,
      createdAt: new Date()
    };
    
    setUser(mockUser);
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(mockUser));
    
    toast.success('Login realizado com sucesso!', {
      description: `Bem-vindo de volta, ${mockUser.name}!`
    });
    
    setCurrentPage('home');
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    
    toast.info('Você saiu da sua conta');
    setCurrentPage('home');
  };

  const register = (name: string, email: string, password: string) => {
    const mockUser: User = {
      id: Date.now().toString(),
      name,
      email,
      createdAt: new Date()
    };
    
    setUser(mockUser);
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(mockUser));
    
    toast.success('Conta criada com sucesso!', {
      description: `Bem-vindo, ${name}!`
    });
    
    setCurrentPage('home');
  };

  // Cart actions
  const addToCart = (product: Product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        toast.error('Estoque insuficiente', {
          description: `Apenas ${product.stock} unidades disponíveis`
        });
        return;
      }
      
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      
      toast.success('Quantidade atualizada!', {
        description: `${product.name} (${existingItem.quantity + 1}x)`
      });
    } else {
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

  const removeFromCart = (productId: number) => {
    const item = cartItems.find(i => i.id === productId);
    setCartItems(cartItems.filter(item => item.id !== productId));
    
    if (item) {
      toast.info('Produto removido', {
        description: item.name
      });
    }
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const item = cartItems.find(i => i.id === productId);
    if (item && quantity > item.stock) {
      toast.error('Estoque insuficiente');
      return;
    }

    setCartItems(cartItems.map(item =>
      item.id === productId
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCartItems([]);
    toast.info('Carrinho limpo');
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  // Wishlist actions
  const addToWishlist = (productId: number) => {
    if (!isLoggedIn) {
      toast.error('Faça login para adicionar favoritos');
      setCurrentPage('login');
      return;
    }

    const exists = wishlist.find(item => item.productId === productId);
    if (exists) {
      toast.info('Este produto já está nos seus favoritos');
      return;
    }

    setWishlist([...wishlist, { productId, addedAt: new Date() }]);
    toast.success('Adicionado aos favoritos!', {
      action: {
        label: 'Ver lista',
        onClick: () => setCurrentPage('wishlist')
      }
    });
  };

  const removeFromWishlist = (productId: number) => {
    setWishlist(wishlist.filter(item => item.productId !== productId));
    toast.info('Removido dos favoritos');
  };

  const isInWishlist = (productId: number) => {
    return wishlist.some(item => item.productId === productId);
  };

  // Orders
  const createOrder = () => {
    if (!isLoggedIn) {
      toast.error('Faça login para finalizar a compra');
      setCurrentPage('login');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Seu carrinho está vazio');
      return;
    }

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      userId: user!.id,
      items: [...cartItems],
      total: getCartTotal(),
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setOrders([newOrder, ...orders]);
    clearCart();
    
    toast.success('Pedido realizado com sucesso!', {
      description: `Pedido #${newOrder.id}`,
      action: {
        label: 'Ver pedidos',
        onClick: () => setCurrentPage('orders')
      }
    });
  };

  // Filters
  const setFilters = (newFilters: Partial<FilterOptions>) => {
    setFiltersState({ ...filters, ...newFilters });
  };

  const resetFilters = () => {
    setFiltersState(DEFAULT_FILTERS);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        logout,
        register,
        currentPage,
        setCurrentPage,
        selectedProductId,
        setSelectedProductId,
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getCartTotal,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        orders,
        createOrder,
        filters,
        setFilters,
        resetFilters
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
