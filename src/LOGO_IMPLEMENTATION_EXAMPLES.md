# 💻 Exemplos de Implementação - Logo Compra Livre

## 📚 Guia Prático de Uso

Este documento contém exemplos reais de como implementar a logo em diferentes contextos.

---

## 🎯 Exemplos Básicos

### 1. Header Simples

```tsx
import { Logo } from './components/brand';

export function Header() {
  return (
    <header className="bg-[#002244] px-6 py-4">
      <Logo variant="full" size="md" />
    </header>
  );
}
```

**Resultado:**
```
┌─────────────────────────────────┐
│  🛍️💨 Compra Livre             │
└─────────────────────────────────┘
```

---

### 2. Header com Navegação

```tsx
import { Logo } from './components/brand';

export function HeaderWithNav() {
  return (
    <header className="bg-[#002244] text-white">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Logo variant="full" size="md" />
        
        {/* Navigation */}
        <nav className="flex gap-6">
          <a href="/produtos">Produtos</a>
          <a href="/sobre">Sobre</a>
          <a href="/contato">Contato</a>
        </nav>
        
        {/* Actions */}
        <div className="flex gap-4">
          <button>Login</button>
          <button>Carrinho (3)</button>
        </div>
      </div>
    </header>
  );
}
```

---

### 3. Header Responsivo

```tsx
import { Logo } from './components/brand';
import { Menu } from 'lucide-react';

export function ResponsiveHeader() {
  return (
    <header className="bg-[#002244] text-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Mobile: Apenas ícone */}
          <div className="md:hidden">
            <Logo variant="icon" size="sm" />
          </div>
          
          {/* Desktop: Logo completa */}
          <div className="hidden md:block">
            <Logo variant="full" size="lg" />
          </div>
          
          {/* Menu */}
          <button className="md:hidden">
            <Menu size={24} />
          </button>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-6">
            <a href="/">Início</a>
            <a href="/produtos">Produtos</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
```

---

## 🎨 Footer Examples

### 1. Footer Básico

```tsx
import { Logo } from './components/brand';

export function Footer() {
  return (
    <footer className="bg-[#002244] text-white py-12">
      <div className="container mx-auto px-6">
        {/* Logo */}
        <Logo variant="text" size="lg" className="mb-6" />
        
        {/* Copyright */}
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Compra Livre. 
          Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
```

---

### 2. Footer Completo

```tsx
import { Logo } from './components/brand';

export function CompleteFooter() {
  return (
    <footer className="bg-[#002244] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <Logo variant="full" size="lg" className="mb-4" />
            <p className="text-gray-400 text-sm">
              As melhores ofertas e produtos de qualidade,
              com entrega rápida e preços imperdíveis.
            </p>
          </div>
          
          {/* Links */}
          <div>
            <h3 className="mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/sobre">Sobre Nós</a></li>
              <li><a href="/contato">Contato</a></li>
              <li><a href="/faq">FAQ</a></li>
            </ul>
          </div>
          
          {/* Redes Sociais */}
          <div>
            <h3 className="mb-4">Siga-nos</h3>
            <div className="flex gap-4">
              {/* Social icons */}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2025 Compra Livre. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
```

---

## 📧 Email Templates

### 1. Email Signature

```html
<!DOCTYPE html>
<html>
<body>
  <table cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif;">
    <tr>
      <td>
        <!-- Logo como texto (funciona em todos os clientes) -->
        <div style="font-size: 24px; margin-bottom: 8px;">
          <span style="font-weight: 700; color: #002244;">Compra</span>
          <span style="font-weight: 700; color: #b8002d;">Livre</span>
        </div>
        
        <!-- Informações -->
        <div style="font-size: 14px; color: #4a5568;">
          <strong>João Silva</strong><br>
          Gerente de Vendas<br>
          contato@compralivre.com<br>
          (11) 1234-5678
        </div>
      </td>
    </tr>
  </table>
</body>
</html>
```

---

### 2. Email Marketing Header

```html
<table width="600" align="center" cellpadding="0" cellspacing="0">
  <tr>
    <td style="background-color: #002244; padding: 20px; text-align: center;">
      <!-- Logo como imagem hospedada -->
      <img 
        src="https://compralivre.com/assets/logo-email.png" 
        alt="Compra Livre" 
        width="180" 
        height="48"
        style="display: block; margin: 0 auto;"
      />
    </td>
  </tr>
  <tr>
    <td style="padding: 40px 20px;">
      <h1 style="color: #002244;">Oferta Especial!</h1>
      <p>Confira nossas ofertas imperdíveis...</p>
    </td>
  </tr>
</table>
```

---

## 🎴 Card Examples

### 1. Product Card

```tsx
import { Logo } from './components/brand';

export function ProductCard() {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Brand Badge */}
      <div className="p-3 bg-gray-50">
        <Logo variant="icon" size="sm" />
      </div>
      
      {/* Product Image */}
      <img src="/product.jpg" alt="Product" className="w-full h-48 object-cover" />
      
      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-xl mb-2">Produto Premium</h3>
        <p className="text-gray-600 mb-4">Descrição do produto...</p>
        <p className="text-2xl text-[#002244] mb-4">R$ 99,90</p>
        
        <button className="w-full bg-[#b8002d] text-white py-3 rounded-lg hover:bg-[#e0003f]">
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  );
}
```

---

### 2. Promotional Banner

```tsx
import { Logo } from './components/brand';

export function PromoBanner() {
  return (
    <div className="bg-gradient-to-r from-[#002244] to-[#003366] text-white p-8 rounded-2xl">
      <div className="flex items-center justify-between">
        <div>
          <Logo variant="icon" size="lg" />
        </div>
        <div className="flex-1 px-8">
          <h2 className="text-3xl mb-2">Black Friday Compra Livre</h2>
          <p className="text-xl">Até 70% OFF em produtos selecionados!</p>
        </div>
        <button className="bg-[#b8002d] hover:bg-[#e0003f] px-8 py-4 rounded-lg text-lg">
          Ver Ofertas
        </button>
      </div>
    </div>
  );
}
```

---

## 📱 Mobile App

### 1. Splash Screen

```tsx
import { AnimatedLogo } from './components/brand';

export function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#002244] to-[#003366] flex items-center justify-center">
      <div className="text-center">
        <AnimatedLogo size="lg" />
        <p className="text-white mt-8 text-xl">Carregando...</p>
      </div>
    </div>
  );
}
```

---

### 2. App Header

```tsx
import { Logo } from './components/brand';
import { Menu, ShoppingCart } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <button>
          <Menu size={24} />
        </button>
        
        <Logo variant="icon" size="sm" />
        
        <button className="relative">
          <ShoppingCart size={24} />
          <span className="absolute -top-2 -right-2 bg-[#b8002d] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            3
          </span>
        </button>
      </div>
    </header>
  );
}
```

---

## 🌐 Landing Page

### 1. Hero Section

```tsx
import { Logo } from './components/brand';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-[#002244] via-[#003366] to-[#b8002d] text-white min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          {/* Logo grande */}
          <Logo variant="full" size="xl" className="mb-12" />
          
          <h1 className="text-6xl mb-6">
            Compre com Liberdade
          </h1>
          <p className="text-2xl mb-12 text-gray-300">
            As melhores ofertas do Brasil, entrega rápida e preços imperdíveis.
          </p>
          
          <div className="flex gap-4">
            <button className="bg-white text-[#002244] px-8 py-4 rounded-lg text-lg hover:bg-gray-100">
              Ver Produtos
            </button>
            <button className="border-2 border-white px-8 py-4 rounded-lg text-lg hover:bg-white/10">
              Saiba Mais
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## 🎯 Loading States

### 1. Page Loading

```tsx
import { AnimatedLogo } from './components/brand';

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="text-center">
        <AnimatedLogo size="lg" />
        <p className="mt-4 text-gray-600">Carregando...</p>
      </div>
    </div>
  );
}
```

---

### 2. Skeleton with Brand

```tsx
import { Logo } from './components/brand';

export function ProductSkeleton() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md">
      <div className="flex items-center gap-2 mb-4">
        <Logo variant="icon" size="sm" />
        <div className="h-4 bg-gray-200 rounded w-24 animate-pulse" />
      </div>
      
      <div className="h-48 bg-gray-200 rounded mb-4 animate-pulse" />
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2 animate-pulse" />
      <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
    </div>
  );
}
```

---

## 📄 Documentation Pages

### 1. About Page Header

```tsx
import { Logo } from './components/brand';

export function AboutHeader() {
  return (
    <section className="bg-[#002244] text-white py-20">
      <div className="container mx-auto px-6 text-center">
        <Logo variant="full" size="xl" className="mb-8 mx-auto" />
        
        <h1 className="text-5xl mb-6">
          Sobre a Compra Livre
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Conectando pessoas aos melhores produtos desde 2025
        </p>
      </div>
    </section>
  );
}
```

---

## 🎨 Social Media

### 1. Instagram Story Template

```tsx
export function InstagramStory() {
  return (
    <div className="w-[1080px] h-[1920px] bg-gradient-to-br from-[#002244] to-[#b8002d] flex items-center justify-center text-white p-20">
      <div className="text-center">
        {/* Logo grande centralizada */}
        <div className="mb-12">
          <svg width="300" height="80" viewBox="0 0 180 48" className="mx-auto">
            {/* Logo SVG content */}
          </svg>
        </div>
        
        <h1 className="text-6xl mb-6">
          Black Friday
        </h1>
        <p className="text-4xl mb-12">
          Até 70% OFF
        </p>
        
        <div className="bg-white text-[#002244] px-12 py-6 rounded-full text-2xl inline-block">
          Compre Agora
        </div>
      </div>
    </div>
  );
}
```

---

## 🔧 Utility Components

### 1. Brand Context Provider

```tsx
import { createContext, useContext } from 'react';

interface BrandContextType {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  logo: {
    default: 'full' | 'icon' | 'text';
    size: 'sm' | 'md' | 'lg' | 'xl';
  };
}

const BrandContext = createContext<BrandContextType>({
  colors: {
    primary: '#002244',
    secondary: '#b8002d',
    accent: '#e0003f',
  },
  logo: {
    default: 'full',
    size: 'md',
  },
});

export function BrandProvider({ children }: { children: React.ReactNode }) {
  return (
    <BrandContext.Provider value={...}>
      {children}
    </BrandContext.Provider>
  );
}

export const useBrand = () => useContext(BrandContext);
```

---

### 2. Logo with Link

```tsx
import { Logo } from './components/brand';
import Link from 'next/link';

export function LogoLink() {
  return (
    <Link href="/" className="hover:opacity-80 transition-opacity">
      <Logo variant="full" size="md" />
    </Link>
  );
}
```

---

## 📊 Analytics & Tracking

### 1. Logo with Tracking

```tsx
import { Logo } from './components/brand';

export function TrackedLogo() {
  const handleLogoClick = () => {
    // Track logo click
    if (window.gtag) {
      window.gtag('event', 'logo_click', {
        event_category: 'navigation',
        event_label: 'header_logo',
      });
    }
  };

  return (
    <button onClick={handleLogoClick}>
      <Logo variant="full" size="md" />
    </button>
  );
}
```

---

## ✅ Checklist de Implementação

Ao implementar a logo, verifique:

- [ ] Tamanho apropriado para o contexto
- [ ] Contraste adequado com fundo
- [ ] Espaço livre ao redor (área de proteção)
- [ ] Versão responsiva em mobile
- [ ] Alt text descritivo
- [ ] Click/tap area adequado
- [ ] Performance (SVG inline quando possível)
- [ ] Acessibilidade (ARIA labels)

---

## 📞 Suporte

Precisa de ajuda com implementação?

- 📚 Consulte: [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md)
- 💻 Veja: [components/brand/README.md](./components/brand/README.md)
- 🎨 Demo: `<BrandShowcase />`

---

**© 2025 Compra Livre. Desenvolvido com ❤️**
