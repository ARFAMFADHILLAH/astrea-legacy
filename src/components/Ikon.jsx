const DAFTAR_IKON = {
  wa: {
    kelas: 'ico ico-wa',
    path:
      'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z',
  },
  tiktok: {
    kelas: 'ico ico-tt',
    path:
      'M19.6 6.8a5.1 5.1 0 0 1-3.1-1.05A5.1 5.1 0 0 1 14.5 2h-3.2v12.4a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12V8.6a5.8 5.8 0 0 0-.78-.05 5.8 5.8 0 1 0 5.8 5.8V8.9a8.3 8.3 0 0 0 4.9 1.6V7.2c-.43 0-.85-.14-1.8-.4z',
  },
  motor: {
    kelas: 'ico ico-motor',
    path: 'M19.77 7.23A6 6 0 0 1 15 15H9a6 6 0 0 1-4.77-7.77L5 18h14l-2.23-10.77zM17 17H7a2 2 0 1 0 0 4h10a2 2 0 1 0 0-4z',
  },
  stok: {
    kelas: 'ico ico-stok',
    path: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z',
  },
  'data-user': {
    kelas: 'ico ico-data-user',
    path: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM16 12H8M16 8H8M12 16H8',
  },
  pengeluaran: {
    kelas: 'ico ico-pengeluaran',
    path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z',
  },
  banner: {
    kelas: 'ico ico-banner',
    path: 'M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM5 5h14v14H5V5zm10 8v6h-2v-6h-4V9h4V3h2v6h4v6h-2z',
  },
  pengajuan: {
    kelas: 'ico ico-pengajuan',
    path: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  },
  profil: {
    kelas: 'ico ico-profil',
    path: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 9c2.21 0 4-1.79 4-4S14.21 5 12 5s-4 1.79-4 4 1.79 4 4 4z',
  },
  'kelola-user': {
    kelas: 'ico ico-kelola-user',
    path: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 9a4 4 0 0 1 8 0M23 9a4 4 0 0 1-8 0',
  },
  laporan: {
    kelas: 'ico ico-laporan',
    path: 'M18 20V10M12 20V4M6 20v-6M22 4l-4 4-4-4',
  },
  toko: {
    kelas: 'ico ico-toko',
    path: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3',
  },
  keluar: {
    kelas: 'ico ico-keluar',
    path: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  },
  menu: {
    kelas: 'ico ico-menu',
    path: 'M3 12h18M3 6h18M3 18h18',
  },
}

// Path SVG disalin persis dari helper.php (ikon()).
export default function Ikon({ jenis }) {
  const ikon = DAFTAR_IKON[jenis]
  if (!ikon) return null

  return (
    <svg className={ikon.kelas} viewBox="0 0 24 24" aria-hidden="true">
      <path d={ikon.path} />
    </svg>
  )
}
