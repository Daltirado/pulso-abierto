
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import '../../App.css'

interface AppLayoutProps {
  children: ReactNode
}

function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-layout">
      <header className="app-header">
        <Link className="app-brand" to="/">
          <span className="app-brand__symbol">P</span>
          <span>Pulso Abierto</span>
        </Link>

        <span className="app-header__label">
          MERCADO CRIPTO
        </span>
      </header>

      <main className="app-main">
        {children}
      </main>

      <footer className="app-footer">
        Datos de mercado proporcionados por CoinGecko.
      </footer>
    </div>
  )
}

export default AppLayout
