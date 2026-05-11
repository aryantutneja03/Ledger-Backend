export function Badge({ children, variant = 'muted' }) {
  const map = {
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    muted: 'badge-muted',
  }
  return <span className={`badge ${map[variant] || map.muted}`}>{children}</span>
}
