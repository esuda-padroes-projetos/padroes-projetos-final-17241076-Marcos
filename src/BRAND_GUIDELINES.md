# 🎨 GUIA DE IDENTIDADE VISUAL - COMPRA LIVRE

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Logo](#logo)
3. [Cores](#cores)
4. [Tipografia](#tipografia)
5. [Uso e Aplicações](#uso-e-aplicações)
6. [Exemplos de Código](#exemplos-de-código)

---

## 🎯 Visão Geral

A identidade visual do **Compra Livre** reflete modernidade, confiança e liberdade de escolha. Nossa marca combina elementos de e-commerce (sacola de compras) com símbolos de liberdade (asa/movimento), criando uma identidade única e memorável.

### Valores da Marca
- **Confiança** - Representada pelo azul sólido
- **Paixão** - Expressa pelo vermelho vibrante
- **Liberdade** - Simbolizada pela asa dinâmica
- **Modernidade** - Demonstrada pelo design minimalista

---

## 🏷️ Logo

### Versão Principal

A logo principal combina um ícone (sacola com asa) e o wordmark "Compra Livre".

```
┌─────────────────────────────────┐
│  🛍️💨  Compra Livre            │
│  (ícone) (texto bicolor)         │
└─────────────────────────────────┘
```

**Componentes:**
1. **Ícone:** Sacola de compras com asa estilizada
2. **Wordmark:** "Compra" (azul) + "Livre" (vermelho)

### Variações Disponíveis

#### 1. Logo Completa (`variant="full"`)
- **Uso:** Header, footer, materiais impressos
- **Tamanhos:** sm (32px), md (40px), lg (48px), xl (64px)

```tsx
<Logo variant="full" size="md" />
```

#### 2. Apenas Ícone (`variant="icon"`)
- **Uso:** Favicon, apps mobile, espaços reduzidos
- **Tamanhos:** 16px, 32px, 48px, 64px

```tsx
<Logo variant="icon" size="sm" />
```

#### 3. Apenas Texto (`variant="text"`)
- **Uso:** Rodapés, assinaturas de email
- **Tamanhos:** Responsivo

```tsx
<Logo variant="text" size="lg" />
```

#### 4. App Icon
- **Uso:** Favicon, PWA icon, app mobile
- **Formato:** Quadrado com cantos arredondados

```tsx
<AppIcon size={32} />
```

### Área de Proteção

Mantenha um espaço livre equivalente à altura da letra "C" ao redor da logo.

```
       ↕ C
    ┌─────────┐
  → │  LOGO   │ ←
    └─────────┘
       ↕ C
```

### Tamanho Mínimo

- **Digital:** 100px de largura
- **Impresso:** 25mm de largura
- **Ícone sozinho:** 16px (mínimo)

---

## 🎨 Cores

### Paleta Primária

#### Azul Marinho (#002244)
- **RGB:** 0, 34, 68
- **CMYK:** 100, 82, 38, 56
- **Uso:** Textos principais, backgrounds, elementos de confiança

**Significado:** Confiança, profissionalismo, estabilidade

```css
--primary: #002244;
```

#### Vermelho Vinho (#b8002d)
- **RGB:** 184, 0, 45
- **CMYK:** 15, 100, 88, 10
- **Uso:** CTAs, destaques, elementos de ação

**Significado:** Paixão, urgência, promoções

```css
--secondary: #b8002d;
```

### Paleta Secundária

#### Vermelho Claro (#e0003f)
- **Uso:** Hover states, highlights
```css
--accent: #e0003f;
```

#### Azul Médio (#003366)
- **Uso:** Variações, gradientes
```css
--primary-light: #003366;
```

### Cores Neutras

#### Backgrounds
```css
--background: #f8f9fb;      /* Fundo principal */
--background-alt: #ffffff;  /* Cards e containers */
```

#### Textos
```css
--text-primary: #002244;    /* Títulos */
--text-secondary: #4a5568;  /* Corpo */
--text-muted: #718096;      /* Auxiliar */
```

### Combinações Recomendadas

#### ✅ Permitido
- Azul (#002244) + Branco (#ffffff)
- Vermelho (#b8002d) + Branco (#ffffff)
- Azul (#002244) + Vermelho (#b8002d)
- Cinza claro (#f8f9fb) + Azul (#002244)

#### ❌ Evitar
- Vermelho sobre Azul
- Cores muito próximas
- Baixo contraste

---

## 📝 Tipografia

### Font Stack

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
             'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 
             'Fira Sans', 'Droid Sans', 'Helvetica Neue', 
             sans-serif;
```

### Hierarquia

#### Títulos (H1-H6)
```css
h1 { font-size: 3rem; font-weight: 700; }    /* 48px */
h2 { font-size: 2.25rem; font-weight: 700; } /* 36px */
h3 { font-size: 1.875rem; font-weight: 600; } /* 30px */
h4 { font-size: 1.5rem; font-weight: 600; }  /* 24px */
```

#### Corpo
```css
p { font-size: 1rem; font-weight: 400; line-height: 1.5; }
```

#### Botões
```css
button { font-size: 1rem; font-weight: 600; }
```

### Pesos Recomendados
- **Regular (400):** Texto corrido
- **Medium (500):** Labels, subtítulos
- **Semibold (600):** Botões, destaques
- **Bold (700):** Títulos principais

---

## 💼 Uso e Aplicações

### Fundos Permitidos

#### ✅ Sobre Fundo Claro
```tsx
// Logo colorida normal
<Logo variant="full" size="md" />
```

#### ✅ Sobre Fundo Escuro (#002244)
```tsx
// Logo com texto branco (criar versão invertida)
<Logo variant="full" size="md" className="text-white" />
```

#### ⚠️ Sobre Imagens
Sempre use um overlay semi-transparente ou área sólida.

### Espaçamentos

#### Padding Padrão
```tsx
// Header
<header className="px-6 lg:px-12 py-4">
  <Logo />
</header>

// Cards
<div className="p-6">
  <Logo variant="icon" size="sm" />
</div>
```

### Responsividade

```tsx
// Mobile: Ícone + texto menor
<div className="md:hidden">
  <Logo variant="icon" size="sm" />
</div>

// Desktop: Logo completa
<div className="hidden md:block">
  <Logo variant="full" size="md" />
</div>
```

---

## 💻 Exemplos de Código

### Header Principal

```tsx
import { Logo } from './components/brand/Logo';

export function Header() {
  return (
    <header className="bg-[#002244] text-white py-4 px-6">
      <Logo variant="full" size="md" />
    </header>
  );
}
```

### Footer

```tsx
export function Footer() {
  return (
    <footer className="bg-[#002244] text-white py-8">
      <Logo variant="text" size="lg" />
      <p className="text-sm text-gray-400 mt-4">
        © 2025 Compra Livre. Todos os direitos reservados.
      </p>
    </footer>
  );
}
```

### Loading State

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

### Favicon (HTML)

```html
<!-- public/index.html -->
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

### Email Signature

```html
<div style="font-family: sans-serif;">
  <div style="font-size: 20px; font-weight: 700; color: #002244;">
    Compra<span style="color: #b8002d;">Livre</span>
  </div>
  <p style="color: #4a5568; margin-top: 8px;">
    As melhores ofertas do Brasil
  </p>
</div>
```

---

## 🚫 O Que NÃO Fazer

### ❌ Modificações Proibidas

1. **Não altere as proporções**
   ```
   ❌ Logo esticada ou comprimida
   ```

2. **Não mude as cores**
   ```
   ❌ Logo em verde, amarelo, etc.
   ```

3. **Não adicione efeitos**
   ```
   ❌ Sombras pesadas, gradientes não autorizados, 3D
   ```

4. **Não rotacione**
   ```
   ❌ Logo inclinada ou de cabeça para baixo
   ```

5. **Não altere a tipografia**
   ```
   ❌ Usar fontes diferentes no wordmark
   ```

### ⚠️ Atenção Especial

- Sempre mantenha a proporção original
- Use versões vetoriais quando possível (SVG)
- Respeite a área de proteção
- Teste legibilidade em diferentes tamanhos
- Garanta contraste adequado (WCAG AA)

---

## 📦 Arquivos Disponíveis

### Formatos Exportados

```
/assets/brand/
├── logo-full.svg           # Logo completa (vetor)
├── logo-icon.svg          # Apenas ícone (vetor)
├── logo-text.svg          # Apenas texto (vetor)
├── logo-full.png          # Logo completa (PNG alta res)
├── logo-icon.png          # Ícone (PNG 512x512)
├── favicon.svg            # Favicon (SVG)
├── favicon.ico            # Favicon (ICO)
├── apple-touch-icon.png   # iOS icon (180x180)
└── og-image.png           # Social media (1200x630)
```

---

## 🎯 Checklist de Aplicação

Antes de usar a logo, verifique:

- [ ] Tamanho mínimo respeitado?
- [ ] Área de proteção mantida?
- [ ] Cores corretas (sem modificações)?
- [ ] Contraste adequado com o fundo?
- [ ] Legível no tamanho aplicado?
- [ ] Proporções originais mantidas?
- [ ] Formato apropriado (SVG para web)?

---

## 📞 Contato

Para dúvidas sobre uso da marca:
- 📧 brand@compralivre.com
- 📚 Documentação completa: `/BRAND_GUIDELINES.md`

---

## 📜 Versão

**Versão:** 2.0.0  
**Última Atualização:** Janeiro 2025  
**Criado por:** Equipe de Design Compra Livre

---

**© 2025 Compra Livre. Todos os direitos reservados.**

Este guia é um documento vivo e será atualizado conforme a marca evolui.
