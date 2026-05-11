export function Spinner({ size = 'sm' }) {
  return <span className={`spinner ${size === 'lg' ? 'spinner-lg' : ''}`} />
}

export function FullPageLoader({ label = 'Loading…' }) {
  return (
    <div className="full-loader">
      <Spinner size="lg" />
      <div>{label}</div>
    </div>
  )
}
