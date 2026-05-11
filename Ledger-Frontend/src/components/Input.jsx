import { forwardRef } from 'react'

export const Input = forwardRef(function Input(
  { label, error, hint, id, className = '', ...rest },
  ref
) {
  const inputId = id || rest.name
  return (
    <div className="form-group">
      {label && <label className="label" htmlFor={inputId}>{label}</label>}
      <input
        id={inputId}
        ref={ref}
        className={`input ${error ? 'error' : ''} ${className}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...rest}
      />
      {error
        ? <span id={`${inputId}-error`} className="error-text">{error}</span>
        : hint ? <span className="dim" style={{ fontSize: '0.78rem' }}>{hint}</span> : null}
    </div>
  )
})
