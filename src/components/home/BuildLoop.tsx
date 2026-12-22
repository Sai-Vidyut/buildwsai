import { cn } from '../../lib/cn'

const steps = ['Idea', 'Judgment', 'Model', 'Schema', 'Ship']

type Props = {
  className?: string
}

export function BuildLoop({ className }: Props) {
  return (
    <div className={cn(className)}>
      <p className="mb-4 font-semibold">One loop. The model is a step, not the system.</p>
      <ol className="m-0 grid list-none grid-cols-5 border-t-2 border-[var(--color-ink)] p-0">
        {steps.map((step) => (
          <li
            key={step}
            className={cn('display pt-3 text-[clamp(0.85rem,2.2vw,1.75rem)]', step === 'Model' && 'text-[var(--color-signal)]')}
          >
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}
