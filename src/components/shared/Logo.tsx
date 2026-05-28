// src/components/shared/Logo.tsx

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  light?: boolean
}

const sizes = {
  sm: { box: 30, font: 16, text: 17 },
  md: { box: 36, font: 19, text: 20 },
  lg: { box: 48, font: 24, text: 24 },
}

export const Logo = ({ size = 'md', light = false }: LogoProps) => {
  const s = sizes[size]
  return (
    <div className="flex items-center gap-2.5">
      <div
        style={{ width: s.box, height: s.box, fontSize: s.font }}
        className="bg-accent rounded-lg flex items-center justify-center font-bold text-white shrink-0"
      >
        F
      </div>
      <span
        style={{ fontSize: s.text }}
        className={`font-display font-bold ${light ? 'text-surface' : 'text-primary-900 dark:text-surface'}`}
      >
        FestPOS
      </span>
    </div>
  )
}
