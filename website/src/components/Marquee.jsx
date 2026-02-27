import '../styles/marquee.css'

const ITEMS = [
  'Community Events',
  'Civic Improvements',
  'Public Art',
  'Royersford, PA',
  'Built Together',
]

export default function Marquee() {
  // Duplicate items so the seamless loop works
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {doubled.map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  )
}
