import { Spinner } from './Spinner.jsx'

export function Button({
  children,
  variant = 'default',
  loading = false,
  block = false,
  type = 'button',
  ...rest
}) {
  const cls = [
    'btn',
    variant === 'primary' && 'btn-primary',
    variant === 'ghost' && 'btn-ghost',
    variant === 'danger' && 'btn-danger',
    block && 'btn-block',
  ].filter(Boolean).join(' ')

  return (
    <button type={type} className={cls} disabled={loading || rest.disabled} {...rest}>
      {loading && <Spinner />}
      <span>{children}</span>
    </button>
  )
}
