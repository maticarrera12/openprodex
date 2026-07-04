'use client'

type PenWinnerPickerProps = {
  homeCode: string
  awayCode: string
  value: string | null
  onChange: (code: string | null) => void
  size?: "default" | "compact" | "inline"
}

const CONTAINER_CLASSES = {
  default: "flex gap-2",
  compact: "flex items-center gap-1.5",
  inline: "flex items-center gap-1.5",
} as const

const BUTTON_CLASSES = {
  default: "flex-1 rounded-lg border px-2.5 py-1.5 font-mono text-xs whitespace-nowrap transition",
  compact: "rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold",
  inline: "rounded-md border px-2 py-1 text-[10px] font-medium transition",
} as const

// Selected/unselected color pairs differ for the "inline" variant (used in the
// onboarding bracket step, which follows the shadcn primary/foreground tokens)
// vs "default"/"compact" (which use the lime/bg2/text2 custom-property tokens).
// Kept per-size to preserve each surface's original colors exactly.
const SELECTED_CLASSES = {
  default: "border-(--color-lime-deep) bg-(--color-lime-bg) text-(--color-primary)",
  compact: "border-(--color-lime-deep) bg-(--color-lime-bg) text-(--color-primary)",
  inline: "border-primary/50 bg-primary/15 text-primary",
} as const

const UNSELECTED_CLASSES = {
  default: "border-(--color-border-hi) bg-(--color-bg2) text-(--color-text2)",
  compact: "border-(--color-border-hi) bg-(--color-bg2) text-(--color-text2)",
  inline: "border-(--color-border-hi) bg-(--color-card-hi) text-foreground",
} as const

export function PenWinnerPicker({ homeCode, awayCode, value, onChange, size = "default" }: PenWinnerPickerProps) {
  return (
    <div className={CONTAINER_CLASSES[size]}>
      {[homeCode, awayCode].map((code) => {
        const selected = value === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(selected ? null : code)}
            className={`${BUTTON_CLASSES[size]} ${selected ? SELECTED_CLASSES[size] : UNSELECTED_CLASSES[size]}`}
          >
            {code}
          </button>
        )
      })}
    </div>
  )
}
