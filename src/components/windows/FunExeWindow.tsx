import type { CSSProperties } from 'react'
import { DraggableWindow } from '../DraggableWindow'

const Wave = ({ text, start = 0 }: { text: string; start?: number }) => (
  <span aria-hidden>
    {[...text].map((letter, i) => (
      <span key={i} className="wave" style={{ '--i': start + i } as CSSProperties}>
        {letter}
      </span>
    ))}
  </span>
)

export const FunExeWindow = () => {
  return (
    <DraggableWindow id="fun-exe" frameless>
      <div className="window filter-black">
        <div className="window-body" role="img" aria-label="Uhhh. So much fun !!">
          <h5>
            <Wave text="Uhhh" />
          </h5>
          <p>
            <Wave text="So much fun !!" start={4} />
          </p>
        </div>
      </div>
    </DraggableWindow>
  )
}
