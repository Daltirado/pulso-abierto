
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="not-found__code">404</span>

      <h1>Página no encontrada</h1>

      <p>
        Lo sentimos, la página que buscas no existe
        o fue movida a otra dirección.
      </p>

      <Link to="/">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFoundPage
