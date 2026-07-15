interface ProofStripProps {
  items: Array<{ value: string; label: string }>
}

export function ProofStrip({ items }: ProofStripProps) {
  return (
    <div className="proof-strip">
      {items.map((item) => (
        <div className="proof-strip__item" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}
