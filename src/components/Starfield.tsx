const STARS = Array.from({ length: 70 }, (_, i) => {
  const layer = (i % 3) + 1
  return {
    id: i,
    left: ((i * 47) % 100) + (i % 7) * 0.3,
    top: ((i * 31) % 88) + (i % 5) * 0.4,
    size: layer === 1 ? 1.5 : layer === 2 ? 2.2 : 3,
    delay: (i % 12) * 0.35,
    duration: 8 + (i % 5) * 2.4,
    layer,
  }
})

export function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {STARS.map((star) => (
        <span
          key={star.id}
          className={`star star-layer-${star.layer}`}
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
