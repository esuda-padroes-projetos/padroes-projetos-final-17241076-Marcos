import { ShoppingCart, Heart, User, LogOut, Package } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Logo } from '../brand/Logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Avatar, AvatarFallback } from '../ui/avatar';

export function Header() {
  const { 
    currentPage, 
    setCurrentPage, 
    isLoggedIn, 
    user, 
    logout, 
    getTotalItems,
    wishlist 
  } = useApp();

  const navItems = [
    { id: 'home' as const, label: 'Início' },
    { id: 'products' as const, label: 'Produtos' },
  ];

  return (
    <header className="bg-[#002244] text-white sticky top-0 z-50 shadow-lg">
      <div className="flex justify-between items-center px-6 lg:px-12 py-4">
        {/* Logo */}
        <div 
          className="cursor-pointer hover:opacity-90 transition-opacity" 
          onClick={() => setCurrentPage('home')}
        >
          <Logo size="md" />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`hover:text-gray-200 transition-colors relative ${
                currentPage === item.id ? 'text-white' : 'text-white/80'
              }`}
            >
              {item.label}
              {currentPage === item.id && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#b8002d]" />
              )}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Wishlist */}
          <button
            onClick={() => setCurrentPage('wishlist')}
            className="relative p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Lista de Desejos"
          >
            <Heart 
              size={22} 
              className={wishlist.length > 0 ? 'fill-[#b8002d] text-[#b8002d]' : ''}
            />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#b8002d] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={() => setCurrentPage('cart')}
            className="relative p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Carrinho"
          >
            <ShoppingCart size={22} />
            {getTotalItems() > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#b8002d] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {getTotalItems()}
              </span>
            )}
          </button>

          {/* User Menu */}
          {isLoggedIn && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-[#b8002d] text-white">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>{user.name}</span>
                    <span className="text-xs text-gray-500">{user.email}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setCurrentPage('profile')}>
                  <User className="mr-2 h-4 w-4" />
                  Meu Perfil
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentPage('orders')}>
                  <Package className="mr-2 h-4 w-4" />
                  Meus Pedidos
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentPage('wishlist')}>
                  <Heart className="mr-2 h-4 w-4" />
                  Lista de Desejos
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <button
              onClick={() => setCurrentPage('login')}
              className="px-4 py-2 bg-[#b8002d] hover:bg-[#e0003f] rounded-lg transition-colors"
            >
              Entrar
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
