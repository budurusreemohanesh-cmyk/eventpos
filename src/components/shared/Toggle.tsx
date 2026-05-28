// src/components/shared/Toggle.tsx

interface ToggleProps {
  checked: boolean
  onChange: () => void
  colorClass?: string
  ariaLabel?: string
}

export const Toggle = ({
  checked,
  onChange,
  colorClass = 'bg-accent',
  ariaLabel = 'toggle',
}: ToggleProps) => (
  <button
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={onChange}
    className={`toggle border-none ${checked ? colorClass : 'bg-muted dark:bg-primary-700'}`}
  >
    <span
      className={`toggle-thumb ${checked ? 'left-[23px]' : 'left-[3px]'}`}
    />
  </button>
)
