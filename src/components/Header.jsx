import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Ikon from './Ikon'
import { usePengaturan } from '../hooks/usePengaturan'
import { useAuth } from '../hooks/useAuth'
import { waUrl } from '../lib/wa'

export default function Header() {
  const { pengaturan } = usePengaturan()
  const { user, loading, signOut, isAdmin } = useAuth()
  const [terbuka, setTerbuka] = useState(false)
  const [logoGagal, setLogoGagal] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setTerbuka(false)
  }, [location.pathname, location.hash])

  async function handleLogout() {
    await signOut()
  }

  return (
    <header>
      <Link className="logo" to="/" aria-label="Astrea Legacy - Beranda">
        <div className="logo-icon">
          {logoGagal ? (
            '🏍️'
          ) : (
            <img src="/galinastreagarage.png" alt="Logo" onError={() => setLogoGagal(true)} />
          )}
        </div>
        <div>
          <span className="logo-text">GALIN ASTREA GARAGE</span>
          <span className="logo-sub">Motor Klasik Terpercaya</span>
        </div>
      </Link>

      <nav className={terbuka ? 'open' : undefined}>
        <Link to="/">Beranda</Link>
        <Link to="/#katalog">Katalog</Link>
        <Link to="/#tentang">Tentang</Link>
        <Link to="/jual" className={location.pathname === '/jual' ? 'nav-item-active' : undefined}>
          Jual Motor
        </Link>
        <a
          href={waUrl(pengaturan.wa_admin)}
          className="btn-wa-header"
          target="_blank"
          rel="noopener"
        >
          <img src="/logo_wa.png" alt="WhatsApp" style={{ width: 28, height: 28, marginRight: 8, verticalAlign: 'middle' }} /> Hubungi Kami
        </a>
        {!loading && user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{user.user_metadata?.username || user.email?.split('@')[0]}</span>
            <button type="button" className="btn-logout-header" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <Link to="/login" className="btn-login-header">Login</Link>
        )}
      </nav>

      <button
        type="button"
        className="nav-toggle"
        onClick={() => setTerbuka((nilai) => !nilai)}
        aria-label="Buka menu"
        aria-expanded={terbuka}
      >
        &#9776;
      </button>
    </header>
  )
}
