export const validators = {
  required: (v) => (v == null || String(v).trim() === '' ? 'This field is required' : null),
  email: (v) =>
    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/.test(String(v || '').trim())
      ? null
      : 'Enter a valid email address',
  minLength: (n) => (v) =>
    String(v || '').length >= n ? null : `Must be at least ${n} characters`,
  positiveNumber: (v) => {
    const n = Number(v)
    if (Number.isNaN(n)) return 'Enter a valid number'
    if (n <= 0) return 'Must be greater than 0'
    return null
  },
  matches: (other, label = 'fields') => (v, all) =>
    v === all[other] ? null : `${label} do not match`,
}

export function runValidators(values, rules) {
  const errors = {}
  for (const field of Object.keys(rules)) {
    const fns = rules[field]
    for (const fn of fns) {
      const err = fn(values[field], values)
      if (err) { errors[field] = err; break }
    }
  }
  return errors
}
