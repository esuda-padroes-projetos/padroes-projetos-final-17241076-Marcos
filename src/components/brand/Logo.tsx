interface LogoProps {
  variant?: 'default' | 'minimal';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function Logo({ variant = 'default', size = 'md', className = '' }: LogoProps) {
  const sizes = {
    sm: { height: 36 },
    md: { height: 44 },
    lg: { height: 56 },
    xl: { height: 72 }
  };

  const currentSize = sizes[size];

  // Logo padrão - Ícone moderno sem texto
  return (
    <svg
      width={currentSize.height}
      height={currentSize.height}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id={`logoGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#002244" />
          <stop offset="100%" stopColor="#00356b" />
        </linearGradient>
      </defs>
      
      {/* Círculo de fundo com gradiente */}
      <circle cx="24" cy="24" r="22" fill={`url(#logoGrad-${size})`} />
      
      {/* Ícone de sacola simplificado */}
      <g transform="translate(12, 13)">
        <path
          d="M4 7L3 26H21L20 7H4Z"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M7 7V5C7 3 9 1.5 12 1.5C15 1.5 17 3 17 5V7"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Detalhe vermelho (livre/liberdade) */}
        <path
          d="M15 4L19 1.5"
          stroke="#b8002d"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

// App Icon para favicon
export function AppIcon({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="appIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#002244" />
          <stop offset="100%" stopColor="#00356b" />
        </linearGradient>
      </defs>
      
      <circle cx="24" cy="24" r="24" fill="url(#appIconGrad)" />
      
      <g transform="translate(12, 13)">
        <path
          d="M4 7L3 26H21L20 7H4Z"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M7 7V5C7 3 9 1.5 12 1.5C15 1.5 17 3 17 5V7"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M15 4L19 1.5"
          stroke="#b8002d"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

// Logo animada para loading
export function AnimatedLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <div className="animate-pulse">
      <Logo size={size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'xl'} />
    </div>
  );
}
