import { useState, type ChangeEvent, type FormEvent } from 'react'

type Profile = { name: string; email: string; subject: string; school: string }
type Settings = { showClassCode: boolean; soundEffects: boolean; autoSave: boolean; emailSummary: boolean; sessionReminder: boolean }
type SettingsKey = keyof Settings
type PasswordFields = { current: string; next: string; confirm: string }
type SavedPassword = { salt: string; hash: string }
type PengaturanProps = { onNotice?: (message: string) => void }

export default function Pengaturan({ onNotice = () => {} }: PengaturanProps) {
  const [profile, setProfile] = useState(() => {
    const defaults = {
      name: 'Vika Triana',
      email: 'vikatriana901@gmail.com',
      subject: 'IPA',
      school: 'SMAN 1 Lempung',
    }

    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem('asalink-profile') || '{}') as Partial<Profile> }
    } catch {
      return defaults
    }
  })
  const [saveMessage, setSaveMessage] = useState('')
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [passwordFields, setPasswordFields] = useState<PasswordFields>({ current: '', next: '', confirm: '' })
  const [passwordMessage, setPasswordMessage] = useState('')
  const [settings, setSettings] = useState<Settings>({ showClassCode: true, soundEffects: true, autoSave: true, emailSummary: false, sessionReminder: true })
  const toggle = (key: SettingsKey) => setSettings((current) => ({ ...current, [key]: !current[key] }))
  const toggleRow = (key: SettingsKey, title: string, detail: string) => <div className="setting-toggle-row"><div><strong>{title}</strong><small>{detail}</small></div><button className={`toggle ${settings[key] ? 'on' : ''}`} aria-label={title} aria-pressed={settings[key]} onClick={() => toggle(key)}><span /></button></div>
  const updateProfile = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfile((current) => ({ ...current, [event.target.name]: event.target.value }))
    setSaveMessage('')
  }
  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    localStorage.setItem('asalink-profile', JSON.stringify(profile))
    setSaveMessage('Perubahan profil berhasil disimpan.')
    onNotice('Profil berhasil disimpan.')
  }
  const updatePasswordField = (event: ChangeEvent<HTMLInputElement>) => {
    setPasswordFields((current) => ({ ...current, [event.target.name]: event.target.value }))
    setPasswordMessage('')
  }
  const savePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (passwordFields.next.length < 8) {
      setPasswordMessage('Kata sandi baru harus terdiri dari minimal 8 karakter.')
      return
    }
    if (passwordFields.next !== passwordFields.confirm) {
      setPasswordMessage('Konfirmasi kata sandi belum cocok.')
      return
    }

    const savedPassword = JSON.parse(localStorage.getItem('asalink-password') || 'null') as SavedPassword | null
    if (savedPassword) {
      const currentHash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${savedPassword.salt}:${passwordFields.current}`))
      const currentHashText = Array.from(new Uint8Array(currentHash), (byte) => byte.toString(16).padStart(2, '0')).join('')
      if (currentHashText !== savedPassword.hash) {
        setPasswordMessage('Kata sandi saat ini tidak sesuai.')
        return
      }
    }

    const salt = crypto.randomUUID()
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${passwordFields.next}`))
    const hashText = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('')
    localStorage.setItem('asalink-password', JSON.stringify({ salt, hash: hashText }))
    setPasswordFields({ current: '', next: '', confirm: '' })
    setPasswordMessage('Kata sandi berhasil diperbarui di browser ini.')
    setShowPasswordForm(false)
  }

  return (
    <div className="settings-page">
      <div className="page-heading"><div><h1>Pengaturan</h1><p>Kelola profil dan preferensi ruang belajar Anda.</p></div></div>
      <form className="settings-card" onSubmit={saveProfile}><div className="settings-card-heading"><div><h2>Profil guru</h2><p>Informasi akun dan sekolah Anda.</p></div><span className="profile-avatar settings-avatar">{profile.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span></div><div className="settings-fields"><label>Nama lengkap<input name="name" value={profile.name} onChange={updateProfile} required /></label><label>Email<input name="email" value={profile.email} onChange={updateProfile} type="email" required /></label><label>Mata pelajaran<select name="subject" value={profile.subject} onChange={updateProfile}><option>Matematika</option><option>IPA</option><option>Bahasa Indonesia</option><option>Fisika</option><option>Kimia</option></select></label><label>Nama sekolah<input name="school" value={profile.school} onChange={updateProfile} required /></label></div><div className="settings-card-actions">{saveMessage && <span className="save-message" role="status">{saveMessage}</span>}<button className="primary-button" type="submit">Simpan perubahan</button></div></form>
      <section className="settings-card"><div className="settings-card-heading"><div><h2>Smartboard terhubung</h2><p>Perangkat yang tersedia di ruang kelas.</p></div><span className="tag turquoise">2 perangkat aktif</span></div><div className="device-row"><span className="device-symbol">▣</span><div><strong>Smartboard ruang XI IPA 2</strong><small>Terhubung · terakhir aktif 2 menit lalu</small></div><span className="tag turquoise">Terhubung</span></div><div className="device-row"><span className="device-symbol">▣</span><div><strong>Smartboard laboratorium</strong><small>Terhubung · terakhir aktif hari ini</small></div><button className="small-button" onClick={() => onNotice('Perangkat smartboard berhasil diputus.')}>Putuskan</button></div></section>
      <section className="settings-card"><div className="settings-card-heading"><div><h2>Preferensi game</h2><p>Atur pengalaman bermain untuk kelas Anda.</p></div></div><label className="settings-select">Durasi default per sesi<select defaultValue="30 menit"><option>15 menit</option><option>30 menit</option><option>45 menit</option><option>60 menit</option></select></label>{toggleRow('showClassCode', 'Tampilkan kode kelas', 'Kode kelas terlihat saat sesi dimulai.')}{toggleRow('soundEffects', 'Efek suara selama game', 'Putar suara saat siswa menjawab.')}{toggleRow('autoSave', 'Simpan hasil secara otomatis', 'Hasil sesi disimpan ke laporan kelas.')}</section>
      <section className="settings-card"><div className="settings-card-heading"><div><h2>Keamanan dan notifikasi</h2><p>Atur pengingat dan ringkasan aktivitas.</p></div></div><div className="settings-select"><span>Kata sandi akun</span><div className="password-row"><input value="••••••••••••" readOnly aria-label="Kata sandi tersimpan" /><button type="button" className="small-button" onClick={() => { setShowPasswordForm((shown) => !shown); setPasswordMessage('') }}>{showPasswordForm ? 'Batal' : 'Ubah kata sandi'}</button></div></div>{passwordMessage && !showPasswordForm && <p className="password-message" role="status">{passwordMessage}</p>}{showPasswordForm && <form className="password-change-form" onSubmit={savePassword}>{localStorage.getItem('asalink-password') && <label>Kata sandi saat ini<input name="current" type="password" autoComplete="current-password" value={passwordFields.current} onChange={updatePasswordField} required /></label>}<label>Kata sandi baru<input name="next" type="password" autoComplete="new-password" value={passwordFields.next} onChange={updatePasswordField} minLength={8} required /></label><label>Konfirmasi kata sandi baru<input name="confirm" type="password" autoComplete="new-password" value={passwordFields.confirm} onChange={updatePasswordField} required /></label>{passwordMessage && <p className="password-message" role="alert">{passwordMessage}</p>}<button className="primary-button" type="submit">Simpan kata sandi</button></form>}{toggleRow('emailSummary', 'Ringkasan mingguan lewat email', 'Terima ringkasan aktivitas kelas setiap minggu.')}{toggleRow('sessionReminder', 'Pengingat sebelum sesi dimulai', 'Ingatkan saya sebelum jadwal game kelas.')}</section>
    </div>
  )
}
