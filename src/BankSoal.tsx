import { useMemo, useState, type FormEvent } from 'react'
import './BankSoal.css'

type Question = {
  text: string
  bloom: string
  type: string
  duration: number
  options?: string[]
  answer?: number
  explanation?: string
}

type Quiz = {
  id: string
  title: string
  subject: string
  grade: string
  count: number
  status: 'Siap' | 'Draft'
  questions: Question[]
}

const initialQuizzes: Quiz[] = [
  {
    id: 'barisan', title: 'Bab 3 · Barisan dan deret', subject: 'Matematika', grade: 'Kelas X', count: 24, status: 'Siap',
    questions: [
      { text: 'Suku ke-5 barisan aritmetika 3, 7, 11, ... adalah?', bloom: 'C2', type: 'Pilihan ganda', duration: 20 },
      { text: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?', bloom: 'C3', type: 'Pilihan ganda', duration: 30, options: ['100', '110', '120', '90'], answer: 1, explanation: 'S10 = 10/2 × (2 × 2 + 9 × 2) = 5 × 22 = 110.' },
      { text: 'Rasio barisan geometri 5, 15, 45, ... adalah 3.', bloom: 'C1', type: 'Benar/salah', duration: 15 },
      { text: 'Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?', bloom: 'C4', type: 'Isian singkat', duration: 45 },
    ],
  },
  { id: 'fungsi', title: 'Bab 2 · Fungsi', subject: 'Matematika', grade: 'Kelas X', count: 30, status: 'Siap', questions: [{ text: 'Jika f(x) = 2x + 3, berapa nilai f(4)?', bloom: 'C3', type: 'Pilihan ganda', duration: 30 }] },
  { id: 'eksponen', title: 'Bab 1 · Eksponen dan logaritma', subject: 'Matematika', grade: 'Kelas X', count: 12, status: 'Draft', questions: [{ text: 'Sederhanakan 2³ × 2⁴.', bloom: 'C2', type: 'Isian singkat', duration: 30 }] },
  { id: 'gerak', title: 'Sistem gerak manusia', subject: 'Biologi', grade: 'Kelas XI', count: 18, status: 'Siap', questions: [{ text: 'Apa fungsi utama tulang rangka?', bloom: 'C1', type: 'Pilihan ganda', duration: 20 }] },
  { id: 'nasional', title: 'Pergerakan nasional', subject: 'Sejarah', grade: 'Kelas XI', count: 9, status: 'Draft', questions: [{ text: 'Pada tahun berapa Budi Utomo didirikan?', bloom: 'C1', type: 'Pilihan ganda', duration: 25 }] },
]

const blooms = ['C1 · Mengingat', 'C2 · Memahami', 'C3 · Menerapkan', 'C4 · Menganalisis', 'C5 · Mengevaluasi', 'C6 · Mencipta']
const emptyQuestion = (): Question => ({ text: '', bloom: 'C3', type: 'Pilihan ganda', duration: 30, options: ['', '', '', ''], answer: 0, explanation: '' })

function readQuizzes(): Quiz[] {
  try {
    const saved = localStorage.getItem('dolan-bank-soal')
    return saved ? JSON.parse(saved) as Quiz[] : initialQuizzes
  } catch {
    return initialQuizzes
  }
}

function BankSoal() {
  const [quizzes, setQuizzes] = useState<Quiz[]>(readQuizzes)
  const [activeId, setActiveId] = useState('barisan')
  const [filter, setFilter] = useState('Semua')
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState<'question' | 'quiz' | null>(null)
  const [editingQuizId, setEditingQuizId] = useState<string | null>(null)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [question, setQuestion] = useState<Question>(emptyQuestion)
  const [quizTitle, setQuizTitle] = useState('')
  const [quizSubject, setQuizSubject] = useState('Matematika')
  const [toast, setToast] = useState('')

  const activeQuiz = quizzes.find((quiz) => quiz.id === activeId) ?? quizzes[0]
  const visibleQuizzes = useMemo(() => quizzes.filter((quiz) =>
    (filter === 'Semua' || quiz.subject === filter)
      && `${quiz.title} ${quiz.subject}`.toLowerCase().includes(search.toLowerCase()),
  ), [filter, quizzes, search])
  const totalQuestions = quizzes.reduce((total, quiz) => total + quiz.count, 0)

  const persist = (next: Quiz[]) => {
    setQuizzes(next)
    localStorage.setItem('dolan-bank-soal', JSON.stringify(next))
  }
  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2400)
  }
  const openQuestion = (index: number | null = null) => {
    setEditingIndex(index)
    setQuestion(index === null ? emptyQuestion() : { ...activeQuiz.questions[index], options: activeQuiz.questions[index].options ?? ['', '', '', ''] })
    setModal('question')
  }
  const saveQuestion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = quizzes.map((quiz) => {
      if (quiz.id !== activeQuiz.id) return quiz
      const questions = [...quiz.questions]
      if (editingIndex === null) questions.push(question)
      else questions[editingIndex] = question
      return { ...quiz, questions, count: editingIndex === null ? quiz.count + 1 : quiz.count, status: 'Draft' as const }
    })
    persist(next)
    setModal(null)
    notify(editingIndex === null ? 'Soal berhasil ditambahkan.' : 'Perubahan soal tersimpan.')
  }
  const deleteQuestion = (index: number) => {
    if (!window.confirm('Hapus soal ini dari kuis?')) return
    persist(quizzes.map((quiz) => quiz.id !== activeQuiz.id ? quiz : {
      ...quiz,
      questions: quiz.questions.filter((_, questionIndex) => questionIndex !== index),
      count: Math.max(0, quiz.count - 1),
    }))
    notify('Soal dihapus.')
  }
  const saveQuiz = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (editingQuizId) {
      const next = quizzes.map((quiz) => quiz.id === editingQuizId
        ? { ...quiz, title: quizTitle.trim(), subject: quizSubject }
        : quiz)
      persist(next)
      notify('Informasi kuis berhasil diperbarui.')
    } else {
      const quiz: Quiz = { id: `quiz-${Date.now()}`, title: quizTitle.trim(), subject: quizSubject, grade: 'Kelas X', count: 0, status: 'Draft', questions: [] }
      persist([quiz, ...quizzes])
      setActiveId(quiz.id)
      notify('Kuis baru berhasil dibuat.')
    }
    setFilter('Semua')
    setSearch('')
    setQuizTitle('')
    setEditingQuizId(null)
    setModal(null)
  }
  const openQuizEditor = (quiz?: Quiz) => {
    setEditingQuizId(quiz?.id ?? null)
    setQuizTitle(quiz?.title ?? '')
    setQuizSubject(quiz?.subject ?? 'Matematika')
    setModal('quiz')
  }
  const deleteQuiz = (quiz: Quiz) => {
    if (!window.confirm(`Hapus kuis “${quiz.title}” dari bank soal?`)) return
    const next = quizzes.filter((item) => item.id !== quiz.id)
    persist(next)
    if (activeId === quiz.id) setActiveId(next[0]?.id ?? '')
    notify('Kuis berhasil dihapus.')
  }

  return (
    <section className="bank-soal">
      <header className="bank-heading">
        <div>
          <span className="bank-eyebrow">RUANG GURU · KOLEKSI KUIS</span>
          <h1>Bank soal</h1>
          <p>Atur kumpulan soal per bab. Satu kuis bisa dipakai di banyak sesi game.</p>
        </div>
        <div className="bank-heading-actions">
          <button className="bank-button" onClick={() => openQuestion()}>＋ Tambah soal</button>
          <button className="bank-button bank-primary" onClick={() => openQuizEditor()}>＋ Kuis baru</button>
        </div>
      </header>

      <div className="bank-stats">
        <article><span className="bank-stat-icon violet-icon">▤</span><div><strong>{quizzes.length}</strong><small>Kuis tersimpan</small></div></article>
        <article><span className="bank-stat-icon mint-icon">☷</span><div><strong>{totalQuestions}</strong><small>Total soal</small></div></article>
        <article><span className="bank-stat-icon peach-icon">◷</span><div><strong>{quizzes.filter((quiz) => quiz.status === 'Draft').length}</strong><small>Masih draft</small></div></article>
      </div>

      <div className="bank-toolbar">
        <label className="bank-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari kuis atau bab..." /></label>
        <div className="bank-filters">
          {['Semua', 'Matematika', 'Biologi', 'Sejarah'].map((subject) => <button key={subject} className={filter === subject ? 'selected' : ''} onClick={() => setFilter(subject)}>{subject}</button>)}
        </div>
      </div>

      <div className="quiz-grid">
        {visibleQuizzes.map((quiz, index) => (
          <article key={quiz.id} className={`quiz-tile ${activeId === quiz.id ? 'active-quiz' : ''}`}>
            <button className="quiz-select" onClick={() => setActiveId(quiz.id)} aria-label={`Pilih ${quiz.title}`}>
              <span className={`quiz-subject-mark mark-${index % 4}`}>{quiz.subject === 'Matematika' ? 'MTK' : quiz.subject.slice(0, 3).toUpperCase()}</span>
              <span className="quiz-title"><strong>{quiz.title}</strong><small>{quiz.subject} · {quiz.grade}</small></span>
            </button>
            <div className="quiz-meta"><span>{quiz.count} soal</span><span className={`quiz-status ${quiz.status === 'Draft' ? 'draft-status' : ''}`}>{quiz.status}</span></div>
            <div className="quiz-levels"><i /><i /><i /></div>
            <div className="quiz-actions"><button className="view-quiz" onClick={() => setActiveId(quiz.id)}>Lihat soal</button><button className="edit-quiz" onClick={() => openQuizEditor(quiz)}>Edit</button><button className="delete-quiz" aria-label={`Hapus ${quiz.title}`} onClick={() => deleteQuiz(quiz)}>♲</button></div>
          </article>
        ))}
        {visibleQuizzes.length === 0 && <div className="quiz-empty">Kuis tidak ditemukan. Coba kata pencarian lain.</div>}
      </div>
      <div className="bloom-legend"><span><i className="legend-basic" />C1–C2</span><span><i className="legend-medium" />C3</span><span><i className="legend-hots" />C4–C6 (HOTS)</span></div>

      {activeQuiz && <section className="question-panel">
        <div className="question-panel-head"><div><h2>Soal dalam kuis: {activeQuiz.title}</h2><p>{activeQuiz.subject} · {activeQuiz.grade} · {activeQuiz.count} soal (contoh ditampilkan)</p></div><div className="question-panel-actions"><button className="bank-button bank-session" onClick={() => notify('Kuis siap dipakai di sesi game.')}>Pakai di sesi</button><button className="bank-button bank-primary" onClick={() => openQuestion()}>＋ Tambah soal ke kuis</button></div></div>
        <div className="question-table-wrap"><table className="question-table"><thead><tr><th>No</th><th>Soal</th><th>Bloom</th><th>Tipe</th><th>Durasi</th><th>Aksi</th></tr></thead><tbody>
          {activeQuiz.questions.length ? activeQuiz.questions.map((item, index) => <tr key={`${activeQuiz.id}-${index}`}><td>{index + 1}</td><td>{item.text}</td><td><span className={`bloom-pill ${item.bloom === 'C3' ? 'bloom-c3' : ''}`}>{item.bloom}</span></td><td>{item.type}</td><td>{item.duration} dtk</td><td><div className="question-row-actions"><button onClick={() => openQuestion(index)}>Edit</button><button className="remove-question" onClick={() => deleteQuestion(index)}>Hapus</button></div></td></tr>) : <tr><td colSpan={6} className="no-questions">Belum ada soal. Tambahkan soal pertama ke kuis ini.</td></tr>}
        </tbody></table></div>
      </section>}

      {modal && <div className={modal === 'question' ? 'bank-modal-backdrop question-page-backdrop' : 'bank-modal-backdrop'} onMouseDown={(event) => { if (modal === 'quiz' && event.target === event.currentTarget) setModal(null) }}>
        <section className={modal === 'question' ? 'bank-modal question-page' : 'bank-modal'} role="dialog" aria-modal="true" aria-labelledby="bank-modal-title">
          <header className={modal === 'question' ? 'bank-modal-header question-page-header' : 'bank-modal-header'}>
            {modal === 'question' ? (
              <div className="question-page-head">
                <button type="button" className="question-back" onClick={() => setModal(null)}>← Kembali ke bank soal</button>
                <div className="question-page-title">
                  <h2 id="bank-modal-title">{editingIndex === null ? 'Tambah soal' : 'Edit soal'}</h2>
                  <span>Generator AI · semester depan</span>
                </div>
              </div>
            ) : (
              <div className="quiz-modal-heading">
                <div><span className="bank-eyebrow">BANK SOAL · KOLEKSI</span><h2 id="bank-modal-title">Buat atau edit kuis</h2><p>Kelola tempat untuk mengumpulkan soal berdasarkan bab.</p></div>
                <button className="bank-modal-close" onClick={() => setModal(null)} aria-label="Tutup">×</button>
              </div>
            )}
          </header>
          {modal === 'quiz' ? <form onSubmit={saveQuiz} className="bank-form"><div className="bank-form-section"><h3>Identitas kuis</h3><div className="bank-form-grid"><label className="bank-field">Nama bab<input required value={quizTitle} onChange={(event) => setQuizTitle(event.target.value)} placeholder="Contoh: Bab 3 · Barisan dan deret" /></label><label className="bank-field">Mata pelajaran<select value={quizSubject} onChange={(event) => setQuizSubject(event.target.value)}><option>Matematika</option><option>Biologi</option><option>Sejarah</option><option>Fisika</option><option>Bahasa Indonesia</option></select></label></div></div><footer className="bank-modal-actions"><button type="button" className="bank-button" onClick={() => { setModal(null); setEditingQuizId(null) }}>Batal</button><button className="bank-button bank-primary">{editingQuizId ? 'Simpan perubahan' : 'Buat kuis'}</button></footer></form> : <form onSubmit={saveQuestion} className="bank-form question-form">
            <div className="bank-form-section"><h3>Identitas soal</h3><div className="bank-form-grid">
              <label className="bank-field">Mapel<select value={activeQuiz?.subject ?? 'Matematika'} disabled={editingIndex !== null} onChange={(event) => { const selected = quizzes.find((quiz) => quiz.subject === event.target.value); if (selected) setActiveId(selected.id) }}><option>Matematika</option><option>Biologi</option><option>Sejarah</option><option>Fisika</option><option>Bahasa Indonesia</option></select></label>
              <label className="bank-field">Bab<input value={activeQuiz?.title ?? ''} readOnly /></label>
              <label className="bank-field">Tipe soal<select value={question.type} onChange={(event) => setQuestion({ ...question, type: event.target.value })}><option>Pilihan ganda</option><option>Benar/salah</option><option>Isian singkat</option></select></label>
              <label className="bank-field">Level Bloom<select value={question.bloom} onChange={(event) => setQuestion({ ...question, bloom: event.target.value })}>{blooms.map((bloom) => <option key={bloom} value={bloom.slice(0, 2)}>{bloom}</option>)}</select></label>
              <label className="bank-field">Kesulitan<select defaultValue="Sedang"><option>Mudah</option><option>Sedang</option><option>Sulit</option></select></label>
              <label className="bank-field">Durasi (detik)<input type="number" min={5} max={600} value={question.duration} onChange={(event) => setQuestion({ ...question, duration: Number(event.target.value) })} required /></label>
            </div></div>
            <div className="bank-form-section"><h3>Isi soal</h3><div className="bank-form-grid">
              <label className="bank-field full-field">Teks soal<textarea value={question.text} onChange={(event) => setQuestion({ ...question, text: event.target.value })} placeholder="Tuliskan pertanyaan untuk siswa..." required rows={3} /></label>
              {question.type === 'Pilihan ganda' && <div className="bank-field full-field"><span>Opsi jawaban — pilih satu sebagai kunci</span><div className="answer-options">{(question.options ?? ['', '', '', '']).map((option, index) => <label className="answer-option" key={index}><input type="radio" name="correct-answer" checked={question.answer === index} onChange={() => setQuestion({ ...question, answer: index })} /><b>{String.fromCharCode(65 + index)}</b><input aria-label={`Opsi ${String.fromCharCode(65 + index)}`} value={option} onChange={(event) => { const options = [...(question.options ?? ['', '', '', ''])]; options[index] = event.target.value; setQuestion({ ...question, options }) }} required /></label>)}</div></div>}
              <label className="bank-field full-field">Pembahasan (tampil setelah jawaban dibuka)<textarea value={question.explanation ?? ''} onChange={(event) => setQuestion({ ...question, explanation: event.target.value })} placeholder="Tambahkan cara penyelesaian atau penjelasan..." rows={2} /></label>
            </div></div>
            <footer className="bank-modal-actions"><button type="button" className="bank-button" onClick={() => setModal(null)}>Batal</button><button className="bank-button bank-primary">Simpan soal</button></footer>
          </form>}
        </section>
      </div>}
      {toast && <div className="bank-toast" role="status">{toast}</div>}
    </section>
  )
}

export default BankSoal
