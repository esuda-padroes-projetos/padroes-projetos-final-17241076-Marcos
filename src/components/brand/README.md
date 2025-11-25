# 🎨 Compra Livre - Sistema de Logo

## 📦 Componentes Disponíveis

### Logo Principal (`Logo.tsx`)

Componente React modular com várias variantes e tamanhos.

#### Importação
```tsx
import { Logo, AppIcon, AnimatedLogo } from './components/brand/Logo';
```

#### Uso Básico

```tsx
// Logo completa (padrão)
<Logo />

// Logo completa com tamanho específico
<Logo variant="full" size="lg" />

// Apenas o ícone
<Logo variant="icon" size="md" />

// Apenas o texto
<Logo variant="text" size="sm" />
```

#### Props

| Prop | Tipo | Padrão | Opções |
|------|------|--------|--------|
| `variant` | string | `'full'` | `'full'` \| `'icon'` \| `'text'` |
| `size` | string | `'md'` | `'sm'` \| `'md'` \| `'lg'` \| `'xl'` |
| `className` | string | `''` | Qualquer classe CSS |

#### Tamanhos (em pixels)

| Size | Height | Font Size |
|------|--------|-----------|
| `sm` | 32px | 1rem |
| `md` | 40px | 1.25rem |
| `lg` | 48px | 1.5rem |
| `xl` | 64px | 2rem |

---

## 🎯 Casos de Uso

### Header do Site

```tsx
export function Header() {
  return (
    <header className="bg-[#002244] p-4">
      <Logo variant="full" size="md" />
    </header>
  );
}
```

### Footer

```tsx
export function Footer() {
  return (
    <footer className="bg-[#002244] text-white p-8">
      <Logo variant="text" size="lg" />
      <p className="mt-4 text-sm">© 2025 Compra Livre</p>
    </footer>
  );
}
```

### Loading Screen

```tsx
import { AnimatedLogo } from './components/brand/Logo';

export function LoadingScreen() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <AnimatedLogo size="lg" />
    </div>
  );
}
```

### Mobile App Icon

```tsx
import { AppIcon } from './components/brand/Logo';

export function PWAIcon() {
  return <AppIcon size={192} />;
}
```

### Card de Produto

```tsx
export function ProductCard() {
  return (
    <div className="bg-white rounded-lg p-4">
      <Logo variant="icon" size="sm" />
      <h3>Nome do Produto</h3>
      <p>R$ 99,90</p>
    </div>
  );
}
```

---

## 🎨 Variantes Alternativas

O projeto inclui 5 designs alternativos em `LogoAlternatives.tsx`:

### 1. Modern Arrow
```tsx
import { LogoModernArrow } from './components/brand/LogoAlternatives';
<LogoModernArrow size={48} />
```
**Características:** Carrinho com seta para cima, moderno e dinâmico

### 2. Circle Badge
```tsx
import { LogoCircleBadge } from './components/brand/LogoAlternatives';
<LogoCircleBadge size={48} />
```
**Características:** Badge circular com monograma CL

### 3. With Heart
```tsx
import { LogoWithHeart } from './components/brand/LogoAlternatives';
<LogoWithHeart size={48} />
```
**Características:** Sacola com coração, foco em customer love

### 4. Tech Style
```tsx
import { LogoTechStyle } from './components/brand/LogoAlternatives';
<LogoTechStyle size={48} />
```
**Características:** Hexágono tech, visual digital

### 5. Elegant
```tsx
import { LogoElegant } from './components/brand/LogoAlternatives';
<LogoElegant size={48} />
```
**Características:** Estilo sofisticado com serif font

---

## 🎭 Showcase Component

Para visualizar todas as variações:

```tsx
import { BrandShowcase } from './components/brand/BrandShowcase';

export function DesignSystemPage() {
  return <BrandShowcase />;
}
```

Isso renderiza uma página completa com:
- ✅ Todas as variantes de logo
- ✅ Todos os tamanhos
- ✅ Paleta de cores
- ✅ App icons
- ✅ Designs alternativos
- ✅ Exemplos em contexto

---

## 📁 Estrutura de Arquivos

```
/components/brand/
├── Logo.tsx                    # Componente principal
├── LogoAlternatives.tsx        # 5 designs alternativos
├── BrandShowcase.tsx          # Página de demonstração
└── README.md                  # Esta documentação

/public/
├── logo.svg                   # Logo SVG otimizada
└── favicon.svg                # Favicon SVG

/
├── BRAND_GUIDELINES.md        # Guia completo de marca
```

---

## 🎨 Cores da Marca

```tsx
// CSS Variables
--primary: #002244;      // Azul Marinho
--secondary: #b8002d;    // Vermelho Vinho
--accent: #e0003f;       // Vermelho Claro
--background: #f8f9fb;   // Cinza Claro
```

```tsx
// Tailwind Classes
className="bg-[#002244]"   // Azul primário
className="text-[#b8002d]" // Vermelho secundário
className="hover:bg-[#e0003f]" // Hover accent
```

---

## 🚫 O Que Evitar

### ❌ Não fazer:

```tsx
// ❌ Mudar cores
<Logo className="text-green-500" />

// ❌ Adicionar filtros pesados
<Logo className="blur-lg drop-shadow-2xl" />

// ❌ Transformações que distorcem
<Logo className="rotate-45 scale-50" />
```

### ✅ Fazer:

```tsx
// ✅ Ajustes sutis de opacidade
<Logo className="opacity-90" />

// ✅ Transições suaves
<Logo className="hover:opacity-80 transition-opacity" />

// ✅ Responsividade
<div className="md:hidden">
  <Logo variant="icon" size="sm" />
</div>
```

---

## 📱 Responsividade

### Exemplo Mobile First

```tsx
export function ResponsiveLogo() {
  return (
    <>
      {/* Mobile: Apenas ícone */}
      <div className="block md:hidden">
        <Logo variant="icon" size="sm" />
      </div>
      
      {/* Tablet: Logo média */}
      <div className="hidden md:block lg:hidden">
        <Logo variant="full" size="md" />
      </div>
      
      {/* Desktop: Logo grande */}
      <div className="hidden lg:block">
        <Logo variant="full" size="lg" />
      </div>
    </>
  );
}
```

---

## 🔧 Customização Avançada

### Alterar Cores (se necessário)

```tsx
// Criar uma versão monocromática
export function MonochromeLogo() {
  return (
    <svg viewBox="0 0 180 48" className="text-white">
      {/* Substituir fills por currentColor */}
      <path fill="currentColor" ... />
    </svg>
  );
}
```

### Criar Variante com Gradiente

```tsx
export function GradientLogo() {
  return (
    <svg viewBox="0 0 180 48">
      <defs>
        <linearGradient id="custom-gradient">
          <stop offset="0%" stopColor="#002244" />
          <stop offset="100%" stopColor="#b8002d" />
        </linearGradient>
      </defs>
      {/* Usar o gradiente */}
    </svg>
  );
}
```

---

## 📊 Performance

### Otimizações Implementadas

- ✅ **SVG inline** - Sem requisições HTTP extras
- ✅ **Componentes leves** - Sem dependências externas
- ✅ **Renderização otimizada** - Usa React.memo se necessário
- ✅ **Tree-shaking friendly** - Imports nomeados

### Bundle Size

```
Logo.tsx: ~2KB (gzipped)
LogoAlternatives.tsx: ~4KB (gzipped)
BrandShowcase.tsx: ~6KB (gzipped)
```

---

## 🧪 Testing

### Checklist de Qualidade

- [ ] Logo renderiza em todos os tamanhos?
- [ ] Todas as variantes funcionam?
- [ ] Legível em fundos claros e escuros?
- [ ] Cores corretas (#002244 e #b8002d)?
- [ ] Responsive em mobile?
- [ ] Acessível (alt text, etc)?

### Teste Visual

```tsx
import { Logo } from './components/brand/Logo';

describe('Logo', () => {
  it('renders without crashing', () => {
    render(<Logo />);
  });
  
  it('renders all variants', () => {
    render(<Logo variant="full" />);
    render(<Logo variant="icon" />);
    render(<Logo variant="text" />);
  });
});
```

---

## 📞 Suporte

Dúvidas sobre a logo?

- 📚 Consulte: `/BRAND_GUIDELINES.md`
- 🎨 Veja exemplos: `<BrandShowcase />`
- 💬 Issues: GitHub Issues

---

## 📜 Changelog

### v2.0.0 (Janeiro 2025)
- ✨ Logo moderna criada
- 🎨 5 variantes alternativas
- 📱 Totalmente responsiva
- ⚡ Otimizada para performance
- 📚 Documentação completa

---

## 🎓 Recursos Adicionais

- [BRAND_GUIDELINES.md](../../BRAND_GUIDELINES.md) - Guia completo
- [Design System Figma](#) - Arquivo Figma
- [Brand Kit Download](#) - Todos os formatos

---

**© 2025 Compra Livre. Desenvolvido com ❤️**
