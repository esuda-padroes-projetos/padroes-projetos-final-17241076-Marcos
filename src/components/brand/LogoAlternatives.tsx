/**
 * Designs Alternativos para Logo (SEM TEXTO)
 * Apenas ícones visuais modernos
 */

// Alternativa 1: Badge Quadrado Arredondado
export function LogoSquareBadge({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 36,
    md: 44,
    lg: 56
  };
  
  const s = sizes[size];
  
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="squareGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#002244" />
          <stop offset="100%" stopColor="#003d7a" />
        </linearGradient>
      </defs>
      
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#squareGrad)" />
      
      <g transform="translate(12, 13)">
        <path d="M4 7L3 26H21L20 7H4Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        <path d="M7 7V5C7 3 9 1.5 12 1.5C15 1.5 17 3 17 5V7" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
        <circle cx="18" cy="3" r="3" fill="#b8002d"/>
      </g>
    </svg>
  );
}

// Alternativa 2: Hexágono Moderno
export function LogoHexagon({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 36,
    md: 44,
    lg: 56
  };
  
  const s = sizes[size];
  
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#002244" />
          <stop offset="100%" stopColor="#00356b" />
        </linearGradient>
      </defs>
      
      <path d="M24 2L42 12L42 32L24 42L6 32L6 12L24 2Z" fill="url(#hexGrad)"/>
      
      <g transform="translate(14, 14)">
        <path d="M3 6L2 20H16L15 6H3Z" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M6 6V4C6 3 7 2 9 2C11 2 12 3 12 4V6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 3L14 1" stroke="#b8002d" strokeWidth="2.5" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

// Alternativa 3: Círculo com Anel
export function LogoRing({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 36,
    md: 44,
    lg: 56
  };
  
  const s = sizes[size];
  
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#002244" />
          <stop offset="100%" stopColor="#00356b" />
        </linearGradient>
      </defs>
      
      <circle cx="24" cy="24" r="22" fill="url(#ringGrad)"/>
      <circle cx="24" cy="24" r="19" stroke="#b8002d" strokeWidth="1" fill="none" opacity="0.3"/>
      
      <g transform="translate(12, 13)">
        <path d="M4 7L3 26H21L20 7H4Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        <path d="M7 7V5C7 3 9 1.5 12 1.5C15 1.5 17 3 17 5V7" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

// Alternativa 4: Octágono
export function LogoOctagon({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 36,
    md: 44,
    lg: 56
  };
  
  const s = sizes[size];
  
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="octGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#002244" />
          <stop offset="100%" stopColor="#003d7a" />
        </linearGradient>
      </defs>
      
      <path d="M14 2L34 2L46 14L46 34L34 46L14 46L2 34L2 14L14 2Z" fill="url(#octGrad)"/>
      
      <g transform="translate(12, 13)">
        <path d="M4 7L3 26H21L20 7H4Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        <path d="M7 7V5C7 3 9 1.5 12 1.5C15 1.5 17 3 17 5V7" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
        <path d="M15 4L19 1.5" stroke="#b8002d" strokeWidth="3" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

// Alternativa 5: Estilo Minimal Flat
export function LogoMinimalFlat({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 36,
    md: 44,
    lg: 56
  };
  
  const s = sizes[size];
  
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <rect x="4" y="4" width="40" height="40" rx="10" fill="#002244"/>
      
      <g transform="translate(12, 13)">
        <path d="M4 7L3 26H21L20 7H4Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        <path d="M7 7V5C7 3 9 1.5 12 1.5C15 1.5 17 3 17 5V7" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
      </g>
      
      <circle cx="38" cy="10" r="5" fill="#b8002d"/>
    </svg>
  );
}

// Showcase de todas as alternativas
export function AlternativesShowcase() {
  return (
    <div className="space-y-8 p-8 bg-gray-50">
      <h2 className="text-3xl text-[#002244] mb-6">Designs Alternativos</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-xl shadow-sm flex flex-col items-center">
          <LogoSquareBadge size="lg" />
          <p className="mt-4 text-sm text-gray-600">Square Badge</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm flex flex-col items-center">
          <LogoHexagon size="lg" />
          <p className="mt-4 text-sm text-gray-600">Hexagon</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm flex flex-col items-center">
          <LogoRing size="lg" />
          <p className="mt-4 text-sm text-gray-600">Ring</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm flex flex-col items-center">
          <LogoOctagon size="lg" />
          <p className="mt-4 text-sm text-gray-600">Octagon</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm flex flex-col items-center">
          <LogoMinimalFlat size="lg" />
          <p className="mt-4 text-sm text-gray-600">Minimal Flat</p>
        </div>
      </div>
    </div>
  );
}
