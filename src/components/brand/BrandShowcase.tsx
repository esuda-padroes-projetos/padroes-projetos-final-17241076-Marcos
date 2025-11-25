import { Logo, AppIcon } from './Logo';
import { 
  LogoSquareBadge,
  LogoHexagon,
  LogoRing,
  LogoOctagon,
  LogoMinimalFlat
} from './LogoAlternatives';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

export function BrandShowcase() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center">
          <Logo size="xl" className="mb-6 mx-auto" />
          <h1 className="text-4xl mb-4 text-[#002244]">Sistema de Logo</h1>
          <p className="text-xl text-gray-600">Ícone moderno e profissional</p>
        </div>

        {/* Logo Principal */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Logo Principal</CardTitle>
            <CardDescription>Ícone circular com gradiente - uso recomendado</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Tamanhos */}
            <div>
              <h3 className="text-lg mb-4 text-gray-700">Tamanhos Disponíveis</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center justify-center">
                  <Logo size="sm" />
                  <p className="mt-3 text-sm text-gray-600">Small (36px)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center justify-center">
                  <Logo size="md" />
                  <p className="mt-3 text-sm text-gray-600">Medium (44px)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center justify-center">
                  <Logo size="lg" />
                  <p className="mt-3 text-sm text-gray-600">Large (56px)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center justify-center">
                  <Logo size="xl" />
                  <p className="mt-3 text-sm text-gray-600">XL (72px)</p>
                </div>
              </div>
            </div>

            {/* Sobre fundos diferentes */}
            <div>
              <h3 className="text-lg mb-4 text-gray-700">Sobre Diferentes Fundos</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white border-2 border-gray-200 rounded-xl p-8 flex items-center justify-center">
                  <Logo size="lg" />
                </div>
                <div className="bg-gray-900 rounded-xl p-8 flex items-center justify-center">
                  <Logo size="lg" />
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-8 flex items-center justify-center">
                  <Logo size="lg" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cores */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Paleta de Cores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="bg-[#002244] h-32 rounded-xl shadow-lg mb-3"></div>
                <h3 className="font-semibold mb-1">Azul Marinho</h3>
                <p className="text-sm text-gray-600">#002244</p>
                <p className="text-xs text-gray-500">Base do gradiente</p>
              </div>
              <div>
                <div className="bg-[#b8002d] h-32 rounded-xl shadow-lg mb-3"></div>
                <h3 className="font-semibold mb-1">Vermelho Vinho</h3>
                <p className="text-sm text-gray-600">#b8002d</p>
                <p className="text-xs text-gray-500">Detalhe/Accent</p>
              </div>
              <div>
                <div className="bg-gradient-to-br from-[#002244] to-[#00356b] h-32 rounded-xl shadow-lg mb-3"></div>
                <h3 className="font-semibold mb-1">Gradiente</h3>
                <p className="text-sm text-gray-600">#002244 → #00356b</p>
                <p className="text-xs text-gray-500">Fundo do círculo</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Designs Alternativos */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">5 Designs Alternativos</CardTitle>
            <CardDescription>Diferentes formas geométricas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center">
                <LogoSquareBadge size="lg" />
                <p className="mt-3 text-sm text-gray-600 text-center">Square Badge</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center">
                <LogoHexagon size="lg" />
                <p className="mt-3 text-sm text-gray-600 text-center">Hexagon</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center">
                <LogoRing size="lg" />
                <p className="mt-3 text-sm text-gray-600 text-center">Ring</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center">
                <LogoOctagon size="lg" />
                <p className="mt-3 text-sm text-gray-600 text-center">Octagon</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center">
                <LogoMinimalFlat size="lg" />
                <p className="mt-3 text-sm text-gray-600 text-center">Minimal Flat</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contexto de Uso */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Exemplos em Contexto</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Header Example */}
            <div>
              <h3 className="text-lg mb-3 text-gray-700">Header</h3>
              <div className="bg-[#002244] p-6 rounded-xl">
                <div className="flex justify-between items-center">
                  <Logo size="md" />
                  <div className="flex gap-6 text-white text-sm">
                    <span>Início</span>
                    <span>Produtos</span>
                    <span>Contato</span>
                  </div>
                  <button className="bg-[#b8002d] px-4 py-2 rounded-lg text-white text-sm">
                    Login
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Header */}
            <div>
              <h3 className="text-lg mb-3 text-gray-700">Mobile Header</h3>
              <div className="bg-white border-2 border-gray-200 p-4 rounded-xl max-w-sm">
                <div className="flex justify-between items-center">
                  <button className="text-[#002244]">☰</button>
                  <Logo size="sm" />
                  <button className="text-[#002244]">🛒</button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* App Icons */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Ícones de App</CardTitle>
            <CardDescription>Para favicons, PWA e apps móveis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <AppIcon size={32} />
                </div>
                <p className="text-sm text-gray-600 mt-2">32×32</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <AppIcon size={48} />
                </div>
                <p className="text-sm text-gray-600 mt-2">48×48</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <AppIcon size={64} />
                </div>
                <p className="text-sm text-gray-600 mt-2">64×64</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <AppIcon size={96} />
                </div>
                <p className="text-sm text-gray-600 mt-2">96×96</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Uso e Código */}
        <Card className="bg-gradient-to-br from-[#002244] to-[#003366] text-white">
          <CardHeader>
            <CardTitle className="text-2xl">Como Usar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-black/20 p-4 rounded-lg">
              <code className="text-sm">
                {'import { Logo } from "./components/brand";'}
              </code>
            </div>
            <div className="bg-black/20 p-4 rounded-lg">
              <code className="text-sm">
                {'<Logo size="md" />'}
              </code>
            </div>
            <p className="text-sm text-gray-300">
              Apenas ícone - sem texto
            </p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
