import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import ConfirmDialog from '../../components/ConfirmDialog'
import { ToastHost, useToast } from '../../components/Toast'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'
import { useDaftarUser } from '../../hooks/useAdminData'

export default function KelolaUser() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const { toasts, tampil, tutup } = useToast()
  const { data: daftar = [], isLoading, error } = useDaftarUser()
  const [target, setTarget] = useState(null)
  const [bukaTambah, setBukaTambah] = useState(false)
  const [emailBaru, setEmailBaru] = useState('')
  const [passwordBaru, setPasswordBaru] = useState('')
  const [usernameBaru, setUsernameBaru] = useState('')
  const [roleBaru, setRoleBaru] = useState('admin')
  const [errorTambah, setErrorTambah] = useState('')

  const ubahRole = useMutation({
    mutationFn: async (profil) => {
      const roleTarget = profil.role === 'admin' ? 'user' : 'admin'
      const { error: errorRole } = await supabase.rpc('set_user_role', {
        p_user_id: profil.id,
        p_role: roleTarget,
      })
      if (errorRole) throw errorRole
      return roleTarget
    },
    onSuccess: (roleTarget) => {
      setTarget(null)
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
      queryClient.invalidateQueries({ queryKey: ['pengajuan'] })
      tampil(
        'ok',
        roleTarget === 'admin' ? 'User dijadikan admin!' : 'Akses admin dicabut.',
        roleTarget === 'admin'
          ? 'User ini sekarang bisa membuka dashboard admin.'
          : 'User ini kembali jadi user biasa.'
      )
    },
    onError: (kesalahan) => {
      setTarget(null)
      tampil('err', 'Gagal mengubah role', kesalahan.message)
    },
  })

  const tambahUser = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      setErrorTambah('')
      if (!emailBaru || !passwordBaru || !usernameBaru) {
        throw new Error('Semua kolom wajib diisi!')
      }

      const { data, error: signUpErr } = await supabase.auth.signUp({
        email: emailBaru.trim(),
        password: passwordBaru,
        options: {
          data: { username: usernameBaru.trim() }
        }
      })
      if (signUpErr) throw signUpErr

      if (data?.user) {
        if (roleBaru === 'admin') {
          await supabase.rpc('set_user_role', {
            p_user_id: data.user.id,
            p_role: 'admin',
          })
        }
      }
    },
    onSuccess: () => {
      setBukaTambah(false)
      setEmailBaru('')
      setPasswordBaru('')
      setUsernameBaru('')
      setRoleBaru('admin')
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
      tampil('ok', 'Akun berhasil dibuat!', 'Karyawan/user baru sudah terdaftar.')
    },
    onError: (err) => {
      setErrorTambah(err.message)
    }
  })

  return (
    <>
      <div className="panel">
        <div className="panel-head">
          <div>
            <h2>👥 Daftar User</h2>
            <p>Atur siapa saja yang boleh masuk ke dashboard admin</p>
          </div>
          <button type="button" className="btn-green" onClick={() => setBukaTambah(true)}>
            ＋ Tambah Akun
          </button>
        </div>

        <div className="table-wrap">
          <table className="ku-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Role</th>
                <th className="ku-th-aksi">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr className="empty-row">
                  <td colSpan="3">Memuat daftar user…</td>
                </tr>
              ) : error ? (
                <tr className="empty-row">
                  <td colSpan="3">Gagal memuat user: {error.message}</td>
                </tr>
              ) : daftar.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan="3">Belum ada user terdaftar.</td>
                </tr>
              ) : (
                daftar.map((profil) => {
                  const akunSendiri = profil.id === user?.id

                  return (
                    <tr key={profil.id}>
                      <td className="td-bold">{profil.username}</td>
                      <td>
                        <span
                          className={`ku-badge ${
                            profil.role === 'admin' ? 'ku-badge-admin' : 'ku-badge-user'
                          }`}
                        >
                          {profil.role === 'admin' ? 'Admin' : 'User'}
                        </span>
                      </td>
                      <td>
                        {akunSendiri ? (
                          <span className="ku-me">(akun kamu)</span>
                        ) : (
                          <button
                            type="button"
                            className={`ku-btn ${
                              profil.role === 'admin' ? 'ku-btn-turun' : 'ku-btn-naik'
                            }`}
                            onClick={() => setTarget(profil)}
                          >
                            {profil.role === 'admin' ? 'Turunkan jadi User' : 'Jadikan Admin'}
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ToastHost toasts={toasts} onClose={tutup} />

      <ConfirmDialog
        buka={Boolean(target)}
        ikon="👥"
        judul={
          target?.role === 'admin' ? 'Turunkan user ini jadi User?' : 'Jadikan user ini admin?'
        }
        deskripsi={
          target?.role === 'admin' ? (
            <>
              <b>{target?.username}</b> tidak akan bisa membuka dashboard admin lagi.
            </>
          ) : (
            <>
              <b>{target?.username}</b> akan mendapat akses penuh ke dashboard admin, termasuk
              menghapus produk dan memproses pengajuan.
            </>
          )
        }
        labelYa={target?.role === 'admin' ? 'Ya, Turunkan' : 'Ya, Jadikan Admin'}
        jenis={target?.role === 'admin' ? 'tolak' : 'setujui'}
        memproses={ubahRole.isPending}
        onBatal={() => setTarget(null)}
        onYa={() => target && ubahRole.mutate(target)}
      />

      <ConfirmDialog
        buka={bukaTambah}
        ikon="➕"
        judul="Tambah Akun Karyawan"
        deskripsi={
          <form onSubmit={tambahUser} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500' }}>Username</label>
              <input
                type="text"
                value={usernameBaru}
                onChange={(e) => setUsernameBaru(e.target.value)}
                placeholder="Nama pengguna unik"
                required
                style={{ padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500' }}>Email</label>
              <input
                type="email"
                value={emailBaru}
                onChange={(e) => setEmailBaru(e.target.value)}
                placeholder="email@contoh.com"
                required
                style={{ padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500' }}>Password</label>
              <input
                type="password"
                value={passwordBaru}
                onChange={(e) => setPasswordBaru(e.target.value)}
                placeholder="Minimal 6 karakter"
                required
                minLength={6}
                style={{ padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500' }}>Role</label>
              <select
                value={roleBaru}
                onChange={(e) => setRoleBaru(e.target.value)}
                style={{ padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px' }}
              >
                <option value="admin">Admin (akses panel admin)</option>
                <option value="user">User biasa (hanya situs toko)</option>
              </select>
            </div>
            {errorTambah && <div style={{ color: '#dc2626', fontSize: '13px', fontWeight: '500' }}>⚠️ {errorTambah}</div>}
          </form>
        }
        labelYa="Buat Akun"
        jenis="setujui"
        memproses={tambahUser.isPending}
        onBatal={() => { setBukaTambah(false); setErrorTambah(''); }}
        onYa={(e) => { e.preventDefault(); tambahUser.mutate(e); }}
      />
    </>
  )
}
