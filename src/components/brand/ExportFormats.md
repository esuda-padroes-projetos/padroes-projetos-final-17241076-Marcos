# 📦 Formatos de Exportação - Logo Compra Livre

## 📋 Guia Completo de Formatos

Este documento lista todos os formatos disponíveis da logo e suas aplicações recomendadas.

---

## 🎨 Formatos Vetoriais

### SVG (Scalable Vector Graphics)

#### Logo Completa
- **Arquivo:** `/public/logo.svg`
- **Dimensões:** 180×48px (escalável)
- **Uso:** Web, apps, emails
- **Vantagens:** Escala sem perda, pequeno em KB

```html
<!-- Uso em HTML -->
<img src="/logo.svg" alt="Compra Livre" />

<!-- Inline -->
<svg>...</svg>
```

#### Favicon
- **Arquivo:** `/public/favicon.svg`
- **Dimensões:** 48×48px (escalável)
- **Uso:** Favicon moderno, PWA
- **Vantagens:** Suporta dark mode

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

### EPS (Encapsulated PostScript)
- **Uso:** Impressão profissional, gráficas
- **Cores:** CMYK
- **Software:** Adobe Illustrator, CorelDRAW

**Exportar de:**
```bash
# Converter SVG para EPS
inkscape logo.svg --export-eps=logo.eps
```

### PDF (Portable Document Format)
- **Uso:** Apresentações, documentos, impressão
- **Formato:** PDF/X-1a (para gráficas)

---

## 🖼️ Formatos Raster

### PNG (Portable Network Graphics)

#### Alta Resolução (Print)
```
logo-full@4x.png    → 720×192px  (4x)
logo-full@3x.png    → 540×144px  (3x)
logo-full@2x.png    → 360×96px   (2x)
logo-full.png       → 180×48px   (1x)
```

**Uso:** Web, apps, apresentações

#### Ícone (Quadrado)
```
logo-icon-512.png   → 512×512px
logo-icon-256.png   → 256×256px
logo-icon-128.png   → 128×128px
logo-icon-64.png    → 64×64px
logo-icon-32.png    → 32×32px
logo-icon-16.png    → 16×16px
```

**Uso:** App icons, favicons, UI

### ICO (Icon)
- **Arquivo:** `favicon.ico`
- **Tamanhos incluídos:** 16×16, 32×32, 48×48
- **Uso:** Favicon legado (IE)

```html
<link rel="shortcut icon" href="/favicon.ico" />
```

### WebP (Google)
- **Uso:** Web moderna (melhor compressão)
- **Tamanhos:** Mesmo que PNG
- **Vantagem:** -30% tamanho vs PNG

---

## 📱 Formatos Mobile

### iOS (Apple)

#### App Icon
```
AppIcon.appiconset/
├── icon-1024.png     → 1024×1024 (App Store)
├── icon-180.png      → 180×180   (iPhone)
├── icon-167.png      → 167×167   (iPad Pro)
├── icon-152.png      → 152×152   (iPad)
├── icon-120.png      → 120×120   (iPhone)
├── icon-87.png       → 87×87     (iPhone)
├── icon-80.png       → 80×80     (iPad)
├── icon-76.png       → 76×76     (iPad)
├── icon-60.png       → 60×60     (iPhone)
├── icon-58.png       → 58×58     (iPhone)
├── icon-40.png       → 40×40     (iPad)
└── icon-29.png       → 29×29     (Settings)
```

**Gerar com:**
```tsx
import { AppIcon } from './components/brand/Logo';

// Renderizar em cada tamanho e exportar
```

### Android

#### Launcher Icons
```
mipmap-xxxhdpi/    → 192×192px
mipmap-xxhdpi/     → 144×144px
mipmap-xhdpi/      → 96×96px
mipmap-hdpi/       → 72×72px
mipmap-mdpi/       → 48×48px
```

#### Adaptive Icon
```
ic_launcher.xml          (vector)
ic_launcher_foreground   (foreground layer)
ic_launcher_background   (background layer)
```

---

## 🌐 Formatos Web

### Favicon Package
```
/public/
├── favicon.ico           → 16×16, 32×32, 48×48
├── favicon-16x16.png     → 16×16
├── favicon-32x32.png     → 32×32
├── favicon-96x96.png     → 96×96
├── apple-touch-icon.png  → 180×180
├── android-chrome-192.png → 192×192
├── android-chrome-512.png → 512×512
├── mstile-150x150.png    → 150×150 (Windows)
└── safari-pinned-tab.svg → Monochrome SVG
```

### Web App Manifest
```json
{
  "name": "Compra Livre",
  "short_name": "Compra Livre",
  "icons": [
    {
      "src": "/android-chrome-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/android-chrome-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### HTML Meta Tags
```html
<!-- Standard -->
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">

<!-- Apple -->
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">

<!-- Android -->
<link rel="manifest" href="/site.webmanifest">

<!-- Microsoft -->
<meta name="msapplication-TileColor" content="#002244">
<meta name="msapplication-TileImage" content="/mstile-150x150.png">
```

---

## 📧 Formatos Email

### Email Signature
```html
<!-- Inline SVG (funciona em Gmail) -->
<div style="font-family: sans-serif;">
  <span style="font-size: 24px; font-weight: 700; color: #002244;">
    Compra
  </span>
  <span style="font-size: 24px; font-weight: 700; color: #b8002d;">
    Livre
  </span>
</div>

<!-- Ou imagem PNG -->
<img src="https://compralivre.com/logo-email.png" 
     alt="Compra Livre" 
     width="180" 
     height="48">
```

---

## 🖨️ Formatos Impressão

### CMYK
**Cores convertidas:**
```
Azul Marinho (#002244)
→ C:100 M:82 Y:38 K:56

Vermelho Vinho (#b8002d)
→ C:15 M:100 Y:88 K:10
```

### Tamanhos Impressos
```
Cartão de Visita  → 25mm mínimo
Papel Timbrado    → 50mm
Banner            → 300mm+
Outdoor           → Escalável (vetor)
```

### Formatos
- **PDF/X-1a** - Gráficas profissionais
- **EPS** - Editável em Adobe
- **TIFF** - Alta qualidade (300 DPI)

---

## 🎨 Formatos Social Media

### Open Graph (Facebook, LinkedIn)
```html
<meta property="og:image" content="/og-image.png">
<!-- 1200×630px -->
```

### Twitter Card
```html
<meta name="twitter:image" content="/twitter-image.png">
<!-- 1200×600px -->
```

### Instagram
```
logo-instagram.png → 1080×1080px (square)
```

### YouTube
```
logo-youtube.png → 2560×1440px (channel art)
logo-profile.png → 800×800px (profile)
```

---

## 🎬 Formatos Animação

### GIF Animado
```
logo-animated.gif
- Dimensões: 180×48px
- Frames: 30
- Loop: Infinito
- Uso: Email, web
```

### WebM/MP4
```
logo-animated.webm → Video loop
logo-animated.mp4  → Video loop
- Duração: 3s
- Loop: Sim
- Uso: Hero sections
```

### Lottie (JSON)
```json
{
  "v": "5.7.4",
  "fr": 30,
  "w": 180,
  "h": 48,
  "assets": [],
  "layers": [...]
}
```
**Uso:** Animações complexas na web

---

## 💻 Formatos Código

### React Component
```tsx
import { Logo } from './components/brand/Logo';
<Logo variant="full" size="md" />
```

### Vue Component
```vue
<template>
  <CompraLivreLogo variant="full" size="md" />
</template>
```

### Web Component
```html
<compra-livre-logo variant="full" size="md"></compra-livre-logo>
```

### CSS Background
```css
.logo {
  background-image: url('/logo.svg');
  background-size: contain;
  background-repeat: no-repeat;
  width: 180px;
  height: 48px;
}
```

---

## 📊 Tabela Resumo

| Formato | Uso Principal | Escalável | Transparência |
|---------|--------------|-----------|---------------|
| **SVG** | Web, UI | ✅ Sim | ✅ Sim |
| **PNG** | Web, Apps | ❌ Não | ✅ Sim |
| **JPG** | Fotos, Print | ❌ Não | ❌ Não |
| **EPS** | Print Pro | ✅ Sim | ✅ Sim |
| **PDF** | Documentos | ✅ Sim | ✅ Sim |
| **ICO** | Favicon | ❌ Não | ✅ Sim |
| **WebP** | Web moderno | ❌ Não | ✅ Sim |

---

## 🔧 Ferramentas de Conversão

### Online
- **Cloudconvert** - Conversão universal
- **Favicon Generator** - Pacote favicon completo
- **TinyPNG** - Compressão PNG
- **SVGOMG** - Otimização SVG

### Desktop
- **Adobe Illustrator** - Vetor profissional
- **Inkscape** - Vetor gratuito
- **Figma** - Design e export
- **ImageMagick** - CLI conversion

### Comandos Úteis

```bash
# SVG para PNG (várias resoluções)
for size in 16 32 64 128 256 512; do
  convert -background none logo.svg -resize ${size}x${size} logo-${size}.png
done

# Otimizar SVG
svgo logo.svg -o logo-optimized.svg

# PNG para WebP
cwebp logo.png -q 90 -o logo.webp

# Criar favicon.ico
convert logo-16.png logo-32.png logo-48.png favicon.ico
```

---

## ✅ Checklist de Export

Antes de finalizar, certifique-se:

- [ ] SVG otimizado (< 5KB)
- [ ] PNG em múltiplas resoluções
- [ ] Favicon.ico criado
- [ ] Apple touch icon (180×180)
- [ ] Android chrome icons (192, 512)
- [ ] OG image para social (1200×630)
- [ ] Versões dark/light se necessário
- [ ] Cores CMYK para impressão
- [ ] PDF para documentos
- [ ] Documentação de uso

---

## 📞 Suporte

Precisa de um formato específico?

- 📧 design@compralivre.com
- 💬 Abra uma issue
- 📚 Consulte BRAND_GUIDELINES.md

---

**© 2025 Compra Livre. Todos os direitos reservados.**
