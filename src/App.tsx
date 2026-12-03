import { useState } from 'react'
import './App.css'
import BankSoal from './BankSoal'
import Game from './Game'
import Kelas from './Kelas.jsx'
import Laporan from './Laporan.jsx'
import Pengaturan from './Pengaturan.jsx'

type Menu =
  | 'Beranda'
  | 'Bank soal'
  | 'Sesi game'
  | 'Kelas & siswa'
  | 'Laporan'
  | 'Pengaturan'

const menus: { label: Menu; icon: string }[] = [
  { label: 'Beranda', icon: '⌂' },
  { label: 'Bank soal', icon: '▤' },
  { label: 'Sesi game', icon: '▱' },
  { label: 'Kelas & siswa', icon: '♧' },
  { label: 'Laporan', icon: '▥' },
  { label: 'Pengaturan', icon: '⚙' },
]

function App() {
  const [active, setActive] = useState<Menu>('Beranda')
  const [showCreate, setShowCreate] = useState(false)
  const [sessionName, setSessionName] = useState('Speed Clash')
  const [notice, setNotice] = useState('')
  const pageTitle: Record<Menu, string> = {
    Beranda: 'Ubah bab jadi arena kelas',
    'Bank soal': 'Bank soal kelas',
    'Sesi game': 'Sesi game',
    'Kelas & siswa': 'Kelola kelas & siswa',
    Laporan: 'Laporan pembelajaran',
    Pengaturan: 'Pengaturan aplikasi',
  }

  const createSession = () => {
    if (!sessionName.trim()) {
      setNotice('Nama sesi belum diisi.')
      return
    }

    setNotice(`Sesi "${sessionName}" berhasil disiapkan!`)
    setShowCreate(false)
  }

  if (active === 'Sesi game') return <Game />

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <span>▦</span>
          </div>
          <div>
            ASALink
            <br />
            Arena
          </div>
        </div>

        <nav className="nav-menu">
          {menus.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${
                active === item.label ? 'active' : ''
              }`}
              onClick={() => {
                setActive(item.label)
                setNotice('')
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="avatar">E</div>
          <div>
            <strong>Emi Ngurviani</strong>
            <small>Guru / Admin</small>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            Dashboard <span>/</span> {active}
          </div>

          <div className="top-actions">
            <button
              className="help-button"
              onClick={() => setNotice('Pusat bantuan ASALink Arena')}
            >
              ? Bantuan
            </button>
            <div className="profile-avatar">E</div>
          </div>
        </header>

        <div className={`content-grid ${active === 'Bank soal' ? 'bank-soal-grid' : ['Pengaturan', 'Kelas & siswa', 'Laporan'].includes(active) ? 'settings-layout' : ''}`}>
          {active === 'Bank soal' ? <BankSoal /> : <>
          <section className="center-column">
            {active === 'Pengaturan' ? <Pengaturan onNotice={setNotice} /> : active === 'Kelas & siswa' ? <Kelas onNotice={setNotice} /> : active === 'Laporan' ? <Laporan /> : <>
            <div className="hero-card">
              <div className="hero-copy">
                <span className="eyebrow">
                  ASALINK ARENA • RUANG BELAJAR INTERAKTIF
                </span>

                <h1>{pageTitle[active]}</h1>

                <p>
                  Belajar lebih seru dengan tantangan, permainan,
                  dan kolaborasi di kelas.
                </p>

                <button
                  className="primary-button"
                  onClick={() => setShowCreate(true)}
                >
                  Buat sesi game <span>→</span>
                </button>
              </div>

              <div
                className="tile-board"
                aria-label="Ilustrasi papan permainan"
              >
                <div className="tile lavender">A</div>
                <div className="tile pale"></div>
                <div className="tile pale"></div>
                <div className="tile orange">B</div>

                <div className="tile pale"></div>
                <div className="tile blue">★</div>
                <div className="tile pale"></div>
                <div className="tile orange"></div>

                <div className="tile teal">C</div>
                <div className="tile pale"></div>
                <div className="tile pink"></div>
                <div className="tile rose">D</div>
              </div>

              <div className="hero-decoration decor-one"></div>
              <div className="hero-decoration decor-two"></div>
            </div>

            {notice && (
              <div className="notice-banner">
                {notice}
                <button onClick={() => setNotice('')}>×</button>
              </div>
            )}

            <div className="stats-grid">
              <article className="stat-card">
                <div className="stat-icon peach">☷</div>
                <div>
                  <span>Total soal</span>
                  <strong>24 soal</strong>
                  <small>Bab 3 · Barisan dan deret</small>
                  <div className="progress">
                    <i style={{ width: '68%' }} />
                  </div>
                </div>
              </article>

              <article className="stat-card">
                <div className="stat-icon mint">✓</div>
                <div>
                  <span>Sudah direview</span>
                  <strong>18 dari 24</strong>
                  <small>Siap dipakai di game</small>
                  <div className="progress green">
                    <i style={{ width: '75%' }} />
                  </div>
                </div>
              </article>

              <article className="stat-card">
                <div className="stat-icon periwinkle">☆</div>
                <div>
                  <span>Soal HOTS</span>
                  <strong>Level C4–C6</strong>
                  <small>25% dari total soal</small>
                  <div className="progress purple">
                    <i style={{ width: '25%' }} />
                  </div>
                </div>
              </article>
            </div>

            <div className="section-heading">
              <div>
                <h2>Mode permainan</h2>
                <p>
                  Pilih cara belajar yang paling cocok untuk kelasmu.
                </p>
              </div>

              <button
                className="text-button"
                onClick={() => setActive('Sesi game')}
              >
                Lihat semua →
              </button>
            </div>

            <div className="game-list">
              <article className="game-card">
                <div className="game-icon speed">SC</div>
                <div className="game-info">
                  <h3>Speed Clash</h3>
                  <p>
                    Adu cepat menjawab benar. Cocok untuk pemanasan.
                  </p>
                  <span className="tag turquoise">Cepat & seru</span>
                </div>
                <button
                  className="small-button"
                  onClick={() => {
                    setSessionName('Speed Clash')
                    setShowCreate(true)
                  }}
                >
                  Pakai
                </button>
              </article>

              <article className="game-card">
                <div className="game-icon territory">TG</div>
                <div className="game-info">
                  <h3>Territory Grid</h3>
                  <p>
                    Tim merebut petak. Petak sulit bernilai lebih tinggi.
                  </p>
                  <span className="tag violet">Strategi tim</span>
                </div>
                <button
                  className="small-button"
                  onClick={() => {
                    setSessionName('Territory Grid')
                    setShowCreate(true)
                  }}
                >
                  Pakai
                </button>
              </article>

              <article className="game-card">
                <div className="game-icon quiz">QZ</div>
                <div className="game-info">
                  <h3>Quiz Sprint</h3>
                  <p>
                    Jawab rangkaian soal untuk mengumpulkan poin.
                  </p>
                  <span className="tag yellow">Latihan mandiri</span>
                </div>
                <button
                  className="small-button"
                  onClick={() => {
                    setSessionName('Quiz Sprint')
                    setShowCreate(true)
                  }}
                >
                  Pakai
                </button>
              </article>
            </div>
            </>}
          </section>

          <aside className={`right-column ${['Pengaturan', 'Kelas & siswa', 'Laporan'].includes(active) ? 'settings-aside' : ''}`}>
            <div className="side-panel">
              <div className="panel-title">
                <h3>Notifikasi</h3>
                <button
                  onClick={() =>
                    setNotice('Semua notifikasi sudah ditampilkan.')
                  }
                >
                  →
                </button>
              </div>

              <div className="notification">
                <div className="notification-icon success">✓</div>
                <div>
                  <strong>Sesi selesai</strong>
                  <p>Speed Clash · XI IPA 2</p>
                </div>
              </div>

              <div className="notification">
                <div className="notification-icon warning">△</div>
                <div>
                  <strong>6 soal perlu review</strong>
                  <p>Hasil impor CSV Bab 3</p>
                </div>
              </div>

              <div className="notification">
                <div className="notification-icon device">▣</div>
                <div>
                  <strong>Smartboard terhubung</strong>
                  <p>Ruang XI IPA 2</p>
                </div>
              </div>

              <div className="panel-divider"></div>

              <div className="panel-title">
                <h3>Tips hari ini</h3>
                <button
                  onClick={() =>
                    setNotice(
                      'Tips: Sisipkan soal C4 tiap 3 soal C1–C2 agar siswa tidak hanya menghafal.'
                    )
                  }
                >
                  →
                </button>
              </div>

              <div className="tip-card">
                <div className="tip-play">▶</div>
                <div>
                  <strong>Campur level Bloom</strong>
                  <p>
                    Sisipkan 1 soal C4 tiap 3 soal C1–C2 supaya siswa
                    tidak hanya hafalan.
                  </p>
                </div>
              </div>

              <div className="panel-divider"></div>

              <div className="panel-title">
                <h3>Ajakan berbagi soal</h3>
                <button
                  onClick={() =>
                    setNotice('Daftar ajakan berbagi soal dibuka.')
                  }
                >
                  →
                </button>
              </div>

              <div className="share-card">
                <div className="share-avatar pink-bg">GM</div>
                <div className="share-copy">
                  <strong>[Guru Matematika]</strong>
                  <p>Mengembangkan 30 soal Bab 2 Fungsi</p>
                  <button
                    onClick={() =>
                      setNotice(
                        'Ajakan dari Guru Matematika diterima.'
                      )
                    }
                  >
                    Terima
                  </button>
                </div>
              </div>

              <div className="share-card">
                <div className="share-avatar aqua-bg">GF</div>
                <div className="share-copy">
                  <strong>[Guru Fisika]</strong>
                  <p>Mengajak menyusun soal lintas mapel</p>
                  <button
                    onClick={() =>
                      setNotice('Ajakan dari Guru Fisika diterima.')
                    }
                  >
                    Terima
                  </button>
                </div>
              </div>
            </div>
          </aside>
          </>}
        </div>
      </main>

      {showCreate && (
        <div
          className="modal-backdrop"
          onClick={() => setShowCreate(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setShowCreate(false)}
            >
              ×
            </button>

            <span className="eyebrow">SESI BARU</span>
            <h2>Buat sesi game</h2>
            <p>Siapkan permainan untuk kelasmu.</p>

            <label>Nama sesi</label>
            <input
              value={sessionName}
              onChange={(e) => setSessionName(e.target.value)}
              placeholder="Contoh: Speed Clash"
            />

            <label>Kelas</label>
            <select defaultValue="XI IPA 2">
              <option>XI IPA 2</option>
              <option>X IPA 1</option>
              <option>XII IPA 1</option>
            </select>

            <div className="modal-actions">
              <button
                className="cancel-button"
                onClick={() => setShowCreate(false)}
              >
                Batal
              </button>
              <button className="primary-button" onClick={createSession}>
                Buat sesi →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
