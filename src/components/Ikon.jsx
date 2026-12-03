const ICON_MAP = {
  wa: 'fab fa-whatsapp',
  tiktok: 'fab fa-tiktok',
  motor: 'fa-solid fa-motorcycle',
  stok: 'fa-solid fa-boxes-stacked',
  'data-user': 'fa-solid fa-file-lines',
  pengeluaran: 'fa-solid fa-money-bill-wave',
  banner: 'fa-solid fa-image',
  pengajuan: 'fa-solid fa-clipboard-list',
  profil: 'fa-solid fa-user',
  'kelola-user': 'fa-solid fa-users-gear',
  laporan: 'fa-solid fa-chart-simple',
  toko: 'fa-solid fa-store',
  keluar: 'fa-solid fa-right-from-bracket',
  menu: 'fa-solid fa-bars',
  error: 'fa-solid fa-circle-exclamation',
}

export default function Ikon({ jenis, className = '', size = '1em', style }) {
  const faClass = ICON_MAP[jenis] || 'fa-solid fa-question'
  
  return (
    <i 
      className={`${faClass} ${className}`} 
      aria-hidden="true"
      style={{ fontSize: size, ...style }}
    />
  )
}
