import { Logo } from './Logo';
import { 
  LogoSquareBadge,
  LogoHexagon,
  LogoRing,
  LogoOctagon,
  LogoMinimalFlat
} from './LogoAlternatives';

/**
 * Preview Rápido da Logo - SEM TEXTO
 */
export function QuickPreview() {
  return (
    <div className="p-8 space-y-12 bg-white">
      {/* Logo Principal */}
      <section>
        <h2 className="text-2xl mb-6 text-[#002244]">✨ Logo Principal</h2>
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-12 rounded-2xl inline-block">
          <Logo size="xl" />
        </div>
        <p className="mt-4 text-gray-600">
          Ícone circular com gradiente azul + sacola de compras + detalhe vermelho
        </p>
      </section>

      {/* Tamanhos */}
      <section>
        <h2 className="text-2xl mb-6 text-[#002244]">📏 Tamanhos</h2>
        <div className="flex flex-wrap items-center gap-8">
          <div className="text-center">
            <Logo size="sm" />
            <p className="mt-2 text-sm text-gray-600">Small</p>
          </div>
          <div className="text-center">
            <Logo size="md" />
            <p className="mt-2 text-sm text-gray-600">Medium</p>
          </div>
          <div className="text-center">
            <Logo size="lg" />
            <p className="mt-2 text-sm text-gray-600">Large</p>
          </div>
          <div className="text-center">
            <Logo size="xl" />
            <p className="mt-2 text-sm text-gray-600">XL</p>
          </div>
        </div>
      </section>

      {/* Alternativas */}
      <section>
        <h2 className="text-2xl mb-6 text-[#002244]">🎯 5 Formas Diferentes</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <LogoSquareBadge size="lg" />
            <p className="mt-3 text-sm text-gray-600">Square</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <LogoHexagon size="lg" />
            <p className="mt-3 text-sm text-gray-600">Hexagon</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <LogoRing size="lg" />
            <p className="mt-3 text-sm text-gray-600">Ring</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <LogoOctagon size="lg" />
            <p className="mt-3 text-sm text-gray-600">Octagon</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <LogoMinimalFlat size="lg" />
            <p className="mt-3 text-sm text-gray-600">Flat</p>
          </div>
        </div>
      </section>

      {/* Em Uso */}
      <section>
        <h2 className="text-2xl mb-6 text-[#002244]">📱 Em Uso</h2>
        
        {/* Header */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-2">Header escuro</p>
          <div className="bg-[#002244] p-6 rounded-xl flex items-center justify-between">
            <Logo size="md" />
            <div className="flex gap-6 text-white">
              <span>Início</span>
              <span>Produtos</span>
              <button className="bg-[#b8002d] px-4 py-2 rounded-lg">Entrar</button>
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div>
          <p className="text-sm text-gray-600 mb-2">Mobile</p>
          <div className="bg-white border-2 border-gray-200 p-4 rounded-xl flex items-center justify-between max-w-sm">
            <button className="text-[#002244] text-xl">☰</button>
            <Logo size="sm" />
            <button className="text-[#002244] text-xl">🛒</button>
          </div>
        </div>
      </section>

      {/* Código */}
      <section className="bg-gray-900 p-6 rounded-xl">
        <h2 className="text-xl mb-4 text-white">💻 Código</h2>
        <div className="space-y-3 text-sm font-mono">
          <div className="text-green-400">
            import {`{ Logo }`} from './components/brand';
          </div>
          <div className="text-blue-300">
            {'<Logo size="md" />'}
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="bg-gradient-to-br from-[#002244] to-[#003366] p-8 rounded-2xl text-white">
        <h2 className="text-2xl mb-4">💡 Design Limpo</h2>
        <ul className="space-y-2 text-sm">
          <li>✅ Sem texto - apenas ícone visual</li>
          <li>✅ Reconhecível e memorável</li>
          <li>✅ Funciona em qualquer tamanho</li>
          <li>✅ Moderno e profissional</li>
        </ul>
      </section>
    </div>
  );
}
