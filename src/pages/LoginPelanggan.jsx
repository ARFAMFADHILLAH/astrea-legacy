import { useEffect, useRef, useState } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Ikon from '../components/Ikon'

export default function LoginPelanggan() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const inputEmail = useRef(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [mengirim, setMengirim] = useState(false)
  const [mode, setMode] = useState('login') 

  useEffect(() => {
    inputEmail.current?.focus()
  }, [])

  const redirectTo = searchParams.get('redirect') || '/'

  async function submit(event) {
    event.preventDefault()
    if (mengirim) return

    setError('')
    setMengirim(true)

    try {
      if (mode === 'login') {
        const { data, error: errorMasuk } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })

        if (errorMasuk) {
          const pesan = String(errorMasuk.message || '')
          setPassword('')

          if (/rate limit|too many/i.test(pesan)) {
            setError('Terlalu banyak percobaan. Coba lagi beberapa saat.')
          } else if (/invalid login credentials/i.test(pesan)) {
            setError('Email atau password salah. Coba lagi.')
          } else {
            setError('Login gagal. Email atau password salah.')
          }
          return
        }

        setEmail('')
        setPassword('')
        navigate(redirectTo, { replace: true })
      } else {
        const { data, error: errorDaftar } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { username: email.split('@')[0] }
          }
        })

        if (errorDaftar) {
          const pesan = String(errorDaftar.message || '')
          setPassword('')

          if (/rate limit|too many/i.test(pesan)) {
            setError('Terlalu banyak percobaan. Coba lagi beberapa saat.')
          } else if (/already registered|user already exists/i.test(pesan)) {
            setError('Email sudah terdaftar. Silakan login.')
          } else {
            setError('Daftar gagal. ' + pesan)
          }
          return
        }

        setEmail('')
        setPassword('')
        setError('')
        navigate(redirectTo, { replace: true })
      }
    } finally {
      setMengirim(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand"><Ikon jenis="motor" className="login-brand-icon" /> ASTREA LEGACY</div>
        <div className="form-title">{mode === 'login' ? 'Masuk Akun' : 'Daftar Akun Baru'}</div>
        <div className="form-sub">{mode === 'login' ? 'Silakan login untuk melanjutkan' : 'Buat akun untuk akses fitur lengkap'}</div>

        {error ? <div className="login-modal-error"><Ikon jenis="keluar" className="error-icon" /> {error}</div> : null}

        <form onSubmit={submit}>
          <div className="input-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Masukkan email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              ref={inputEmail}
              disabled={mengirim}
            />
          </div>

          <div className="input-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Masukkan password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={mengirim}
            />
          </div>

          <button type="submit" className="btn-masuk" disabled={mengirim}>
            {mengirim ? 'Memproses…' : (mode === 'login' ? 'Masuk' : 'Daftar')}
          </button>
        </form>

        <div className="login-toggle">
          {mode === 'login' ? (
            <>
              Belum punya akun? <button type="button" onClick={() => { setMode('daftar'); setError(''); }}>Daftar di sini</button>
            </>
          ) : (
            <>
              Sudah punya akun? <button type="button" onClick={() => { setMode('login'); setError(''); }}>Login di sini</button>
            </>
          )}
        </div>

        <div className="login-divider">atau</div>
        <a href={redirectTo} className="btn-kembali">← Kembali ke Toko</a>
      </div>
    </div>
  )
}