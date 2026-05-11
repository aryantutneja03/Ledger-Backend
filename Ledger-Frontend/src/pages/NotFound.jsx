import { Link } from 'react-router-dom'
import { Button } from '../components/Button.jsx'

export default function NotFound() {
  return (
    <section className="page">
      <div className="container" style={{ textAlign: 'center', paddingTop: '6rem' }}>
        <h1 style={{ fontSize: '3rem' }}>404</h1>
        <p className="dim">The page you're looking for doesn't exist.</p>
        <Link to="/"><Button variant="primary">Go home</Button></Link>
      </div>
    </section>
  )
}
