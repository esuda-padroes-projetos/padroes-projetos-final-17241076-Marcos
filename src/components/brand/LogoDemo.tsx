import { Logo } from './Logo';
import { 
  LogoSquareBadge,
  LogoHexagon,
  LogoRing,
  LogoOctagon,
  LogoMinimalFlat
} from './LogoAlternatives';

/**
 * Demonstração Visual Simples
 * Mostra a logo e alternativas lado a lado
 */
export function LogoDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002244] via-[#003366] to-[#00356b] p-12 flex items-center justify-center">
      <div className="max-w-6xl w-full">
        
        {/* Logo Principal em Destaque */}
        <div className="text-center mb-16">
          <div className="inline-block bg-white/10 backdrop-blur-sm p-16 rounded-3xl">
            <Logo size="xl" />
          </div>
          <h1 className="text-5xl text-white mt-8 mb-3">Compra Livre</h1>
          <p className="text-xl text-white/70">Design minimalista e moderno</p>
        </div>

        {/* Tamanhos */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
          <h2 className="text-2xl text-white mb-6">Tamanhos</h2>
          <div className="flex justify-around items-end">
            <div className="text-center">
              <Logo size="sm" />
              <p className="text-white/60 text-sm mt-2">SM</p>
            </div>
            <div className="text-center">
              <Logo size="md" />
              <p className="text-white/60 text-sm mt-2">MD</p>
            </div>
            <div className="text-center">
              <Logo size="lg" />
              <p className="text-white/60 text-sm mt-2">LG</p>
            </div>
            <div className="text-center">
              <Logo size="xl" />
              <p className="text-white/60 text-sm mt-2">XL</p>
            </div>
          </div>
        </div>

        {/* Formas Alternativas */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
          <h2 className="text-2xl text-white mb-6">5 Formas Alternativas</h2>
          <div className="grid grid-cols-5 gap-6">
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-xl">
                <LogoSquareBadge size="lg" />
              </div>
              <p className="text-white/60 text-xs mt-2">Square</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-xl">
                <LogoHexagon size="lg" />
              </div>
              <p className="text-white/60 text-xs mt-2">Hexagon</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-xl">
                <LogoRing size="lg" />
              </div>
              <p className="text-white/60 text-xs mt-2">Ring</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-xl">
                <LogoOctagon size="lg" />
              </div>
              <p className="text-white/60 text-xs mt-2">Octagon</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-xl">
                <LogoMinimalFlat size="lg" />
              </div>
              <p className="text-white/60 text-xs mt-2">Flat</p>
            </div>
          </div>
        </div>

        {/* Código */}
        <div className="mt-8 bg-black/30 rounded-2xl p-6 text-center">
          <code className="text-white/90 font-mono">
            {'import { Logo } from "./components/brand";'}
            <br />
            {'<Logo size="md" />'}
          </code>
        </div>

      </div>
    </div>
  );
}
