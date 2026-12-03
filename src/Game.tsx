import { useMemo, useState } from 'react'
import './Game.css'

type SessionStatus = 'Berlangsung' | 'Terjadwal' | 'Selesai' | 'Draf'
type Session = {
  name: string
  detail: string
  template: string
  className: string
  schedule: string
  status: SessionStatus
  action: string
}
type SessionFilter = 'Semua' | SessionStatus
type SessionView = 'list' | 'create'

const initialSessions: Session[] = [
  { name: 'Pemanasan Bab 3', detail: 'Bab 3 · Barisan dan deret · mode Latihan', template: 'Speed Clash', className: 'XI IPA 2', schedule: 'Hari ini, 07.30', status: 'Berlangsung', action: 'Buka di smartboard' },
  { name: 'Turnamen fungsi', detail: 'Bab 2 · Fungsi · mode Arena', template: 'Rebut Sawah', className: 'X IPA 1', schedule: 'Kamis 3 Des, 09.00', status: 'Terjadwal', action: 'Mulai sekarang' },
  { name: 'Remedial Bab 3', detail: 'Bab 3 · Barisan dan deret · mode Latihan', template: 'Speed Clash', className: 'XI IPA 2', schedule: 'Jumat 4 Des, 10.15', status: 'Terjadwal', action: 'Mulai sekarang' },
  { name: 'Kuis gerak manusia', detail: 'Sistem gerak manusia · mode Latihan', template: 'Speed Clash', className: 'XI IPA 1', schedule: 'Senin 30 Nov, 08.00', status: 'Selesai', action: 'Lihat laporan' },
  { name: 'Rebut Sawah eksponen', detail: 'Bab 1 · Eksponen dan logaritma · mode Arena', template: 'Rebut Sawah', className: 'X IPA 1', schedule: 'Belum dijadwalkan', status: 'Draf', action: 'Lanjutkan' },
]

const templates = [
  { name: 'Speed Clash', badge: 'MVP', description: 'Tercepat menjawab benar dapat poin terbanyak. Buzzer di HP siswa.', level: 'C1–C2 · individu' },
  { name: 'Territory Grid', badge: 'Bonus', description: 'Tim merebut petak papan di smartboard. Petak sulit bernilai lebih tinggi.', level: 'C2–C3 · tim' },
  { name: 'Coin Wager', badge: 'Semester depan', description: 'Siswa mempertaruhkan koin sesuai keyakinan sebelum jawaban dibuka.', level: 'C4–C5 · metakognisi' },
]

const navItems = [
  ['⌂', 'Beranda'], ['☰', 'Bank soal'], ['▱', 'Sesi game'], ['♧', 'Kelas & siswa'], ['▥', 'Laporan'], ['⚙', 'Pengaturan'],
] as const

export default function Game() {
  const [view, setView] = useState<SessionView>('list')
  const [filter, setFilter] = useState<SessionFilter>('Semua')
  const [selectedTemplate, setSelectedTemplate] = useState('Speed Clash')
  const [mode, setMode] = useState('Latihan')
  const [sessions, setSessions] = useState<Session[]>(initialSessions)
  const [notice, setNotice] = useState('')
  const [form, setForm] = useState({ className: 'XI IPA 2', chapter: 'Bab 3 · Barisan dan deret', count: 10 })
  const filtered = useMemo(() => filter === 'Semua' ? sessions : sessions.filter((session) => session.status === filter), [filter, sessions])
  const count = (status: SessionStatus) => sessions.filter((session) => session.status === status).length

  const saveSession = () => {
    setSessions((current) => [{ name: `${selectedTemplate} ${form.chapter.split(' · ')[0]}`, detail: `${form.chapter} · mode ${mode}`, template: selectedTemplate, className: form.className, schedule: 'Belum dijadwalkan', status: 'Draf', action: 'Lanjutkan' }, ...current])
    setView('list')
    setNotice('Sesi game disimpan sebagai draf.')
  }

  const perform = (session: Session, action: string) => {
    if (action === 'Hapus') setSessions((current) => current.filter((item) => item !== session))
    else if (action === 'Edit' || action === 'Lanjutkan') setView('create')
    else setNotice(`${action}: ${session.name}`)
  }

  return <div className="game-page">
    <aside className="game-sidebar">
      <div className="game-brand"><span className="game-brand-mark"><i></i><i></i><i></i><i></i></span><b>DOLAN</b></div>
      <nav>{navItems.map(([icon, label]) => <button key={label} className={`game-nav-item ${label === 'Sesi game' ? 'is-active' : ''}`} onClick={() => label !== 'Sesi game' && setNotice(`${label} belum tersedia di demo ini.`)}><span>{icon}</span>{label}</button>)}</nav>
    </aside>

    <main className={`game-main ${view === 'create' ? 'create-view' : ''}`}>
      {view === 'list' ? <>
        <header className="game-heading"><div><h1>Sesi game</h1><p>Sesi = kuis + template game + kelas + jadwal. Buka sesi di smartboard saat pelajaran dimulai.</p></div><button className="create-session-button" onClick={() => { setView('create'); setNotice('') }}>+ Buat sesi</button></header>
        <section className="session-summary">
          <article><span className="summary-icon running">1</span><div><b>Berlangsung</b><small>Sedang dimainkan</small></div></article>
          <article><span className="summary-icon scheduled">{count('Terjadwal')}</span><div><b>Terjadwal</b><small>Minggu ini</small></div></article>
          <article><span className="summary-icon draft">{count('Draf')}</span><div><b>Draf</b><small>Belum lengkap</small></div></article>
        </section>
        <div className="session-filters">{(['Semua', 'Berlangsung', 'Terjadwal', 'Selesai', 'Draf'] as SessionFilter[]).map((name) => <button key={name} className={filter === name ? 'selected' : ''} onClick={() => setFilter(name)}>{name} ({name === 'Semua' ? sessions.length : count(name)})</button>)}</div>
        {notice && <div className="game-notice">{notice}<button onClick={() => setNotice('')}>×</button></div>}
        <div className="sessions-table-wrap"><table className="sessions-table"><thead><tr><th>Sesi</th><th>Template</th><th>Kelas</th><th>Jadwal</th><th>Status</th><th aria-label="Aksi"></th></tr></thead><tbody>{filtered.map((session, index) => <tr key={`${session.name}-${index}`}><td><b>{session.name}</b><small>{session.detail}</small></td><td><span className={`template-pill ${session.template === 'Speed Clash' ? 'speed-pill' : 'sawah-pill'}`}>{session.template}</span></td><td>{session.className}</td><td>{session.schedule}</td><td><span className={`status-pill ${session.status.toLowerCase()}`}>{session.status}</span></td><td className="session-actions"><button className={`row-primary ${session.status.toLowerCase()}`} onClick={() => perform(session, session.action)}>{session.action}</button><button onClick={() => perform(session, 'Edit')}>Edit</button><button onClick={() => { setSessions((current) => [{ ...session, name: `${session.name} (salinan)`, status: 'Draf', schedule: 'Belum dijadwalkan', action: 'Lanjutkan' }, ...current]); setNotice(`Sesi ${session.name} diduplikat.`) }}>Duplikat</button><button className="delete-action" onClick={() => perform(session, 'Hapus')}>Hapus</button></td></tr>)}</tbody></table></div>
      </> : <div className="create-session-page">
        <button className="back-to-sessions" onClick={() => setView('list')}>← Kembali ke bank soal</button>
        <h1>Buat sesi game</h1>
        <section className="create-section"><h2>1 · Pilih materi</h2><div className="material-fields"><label>Kelas<select value={form.className} onChange={(event) => setForm({ ...form, className: event.target.value })}><option>XI IPA 2</option><option>X IPA 1</option><option>XII IPA 1</option></select></label><label>Bab<select value={form.chapter} onChange={(event) => setForm({ ...form, chapter: event.target.value })}><option>Bab 3 · Barisan dan deret</option><option>Bab 2 · Fungsi</option><option>Bab 1 · Eksponen dan logaritma</option></select></label><label>Jumlah soal<input type="number" min="1" max="50" value={form.count} onChange={(event) => setForm({ ...form, count: Number(event.target.value) })}/></label></div></section>
        <section className="create-section"><h2>2 · Pilih template game</h2><div className="template-options">{templates.map((template) => <button key={template.name} className={`template-card ${selectedTemplate === template.name ? 'chosen' : ''}`} onClick={() => setSelectedTemplate(template.name)}><span className="template-badge">{template.badge}</span><b>{template.name}</b><p>{template.description}</p><small>{template.level}</small></button>)}</div></section>
        <section className="create-section mode-section"><h2>3 · Mode permainan</h2><div className="mode-options"><button className={mode === 'Latihan' ? 'chosen' : ''} onClick={() => setMode('Latihan')}>Latihan · semua siswa main sampai akhir</button><button className={mode === 'Arena' ? 'chosen' : ''} onClick={() => setMode('Arena')}>Arena · eliminasi + revival</button></div></section>
        <footer className="create-footer"><b>Siap: {selectedTemplate} · mode {mode} · {form.count} soal {form.chapter.split(' · ')[0]}</b><button onClick={saveSession}>Tampilkan di smartboard</button></footer>
      </div>}
    </main>
  </div>
}
