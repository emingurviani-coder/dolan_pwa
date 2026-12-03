const bars = [
  ['C1', 86, 'blue'], ['C2', 78, 'blue'], ['C3', 62, 'blue'],
  ['C4', 49, 'orange'], ['C5', 39, 'orange'],
]

export default function Laporan() {
  return (
    <div className="feature-page">
      <div className="page-heading feature-heading"><div><h1>Laporan</h1><p>Pantau hasil belajar dan aktivitas siswa di kelas.</p></div><button className="small-button">Ekspor Excel</button></div>
      <section className="settings-card report-filters"><label>Kelas<select defaultValue="XI IPA 2"><option>XI IPA 2</option><option>X IPA 1</option><option>XII IPA 1</option></select></label><label>Game<select defaultValue="Semua game"><option>Semua game</option><option>Speed Clash</option><option>Territory Grid</option></select></label><label>Periode<select defaultValue="November 2026"><option>November 2026</option><option>Oktober 2026</option></select></label></section>
      <div className="report-stats"><article className="stat-card"><div><span>Sesi dimainkan</span><strong>12</strong><small>+2 dari bulan lalu</small></div></article><article className="stat-card"><div><span>Rata-rata skor</span><strong>71%</strong><small>+8% dari bulan lalu</small></div></article><article className="stat-card"><div><span>Penyelesaian</span><strong>94%</strong><small>30 dari 32 siswa</small></div></article><article className="stat-card"><div><span>Soal HOTS</span><strong>44%</strong><small>Level C4–C6</small></div></article></div>
      <div className="report-panels"><section className="settings-card"><div className="settings-card-heading"><div><h2>Akurasi pemahaman siswa</h2><p>Persentase jawaban benar berdasarkan level kognitif.</p></div></div><div className="report-chart">{bars.map(([label, height, color]) => <div className="chart-column" key={label}><span>{height}%</span><i className={color} style={{ height: `${height}%` }} /><small>{label}</small></div>)}</div></section><section className="settings-card"><div className="settings-card-heading"><div><h2>Siswa perlu perhatian</h2><p>Siswa yang memerlukan dukungan belajar.</p></div></div>{[['Bagas Pratama', 'Belum menyelesaikan 2 sesi'], ['Fajar Ramadhan', 'Nilai rata-rata di bawah 60%'], ['Rizky Maulana', 'Belum mengikuti sesi bulan ini']].map(([name, detail]) => <div className="attention-row" key={name}><span className="student-avatar">{name[0]}</span><div><strong>{name}</strong><small>{detail}</small></div><span className="attention-score">Periksa</span></div>)}</section></div>
      <section className="settings-card report-results"><div className="settings-card-heading"><div><h2>Hasil paling baru</h2><p>Ringkasan sesi belajar terakhir.</p></div></div><div className="table-scroll"><table className="student-table"><thead><tr><th>Sesi game</th><th>Kelas</th><th>Peserta</th><th>Rata-rata</th><th>Tanggal</th></tr></thead><tbody><tr><td>Speed Clash · Barisan</td><td>XI IPA 2</td><td>30 siswa</td><td>82%</td><td>12 Nov 2026</td></tr><tr><td>Territory Grid · Fungsi</td><td>XI IPA 2</td><td>28 siswa</td><td>76%</td><td>10 Nov 2026</td></tr><tr><td>Quiz Sprint · Trigonometri</td><td>X IPA 1</td><td>26 siswa</td><td>88%</td><td>08 Nov 2026</td></tr></tbody></table></div></section>
    </div>
  )
}
