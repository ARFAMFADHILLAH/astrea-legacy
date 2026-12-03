import { formatRupiah } from '../lib/format'
import Ikon from './Ikon'

export default function StatCards({ statistik }) {
  const data = statistik ?? {}

  return (
    <div className="stat-grid">
      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon green"><Ikon jenis="stok" /></div>
        </div>
        <div className="stat-num">{data.totalUnit ?? 0}</div>
        <div className="stat-label">Total Unit</div>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon blue"><Ikon jenis="motor" /></div>
        </div>
        <div className="stat-num">{data.totalReady ?? 0}</div>
        <div className="stat-label">Stok Ready</div>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon red"><Ikon jenis="pengeluaran" /></div>
        </div>
        <div className="stat-num">{data.totalTerjual ?? 0}</div>
        <div className="stat-label">Terjual</div>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon teal"><Ikon jenis="laporan" /></div>
        </div>
        <div className="stat-num stat-num-teal stat-num-money">
          {formatRupiah(data.totalPendapatan)}
        </div>
        <div className="stat-label">Total Pendapatan</div>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon yellow"><Ikon jenis="pengeluaran" /></div>
        </div>
        <div className="stat-num stat-num-plain stat-num-money">
          {formatRupiah(data.totalPengeluaran)}
        </div>
        <div className="stat-label">Total Pengeluaran</div>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon indigo"><Ikon jenis="laporan" /></div>
        </div>
        <div
          className={`stat-num stat-num-money ${
            Number(data.labaBersih ?? 0) >= 0 ? 'laba-positif' : 'laba-negatif'
          }`}
        >
          {formatRupiah(data.labaBersih)}
        </div>
        <div className="stat-label">Laba Bersih</div>
      </div>
    </div>
  )
}
