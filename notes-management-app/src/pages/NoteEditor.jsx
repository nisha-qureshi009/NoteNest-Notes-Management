import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, Trash2 } from 'lucide-react'
import NoteForm from '../components/NoteForm'

export default function NoteEditor({ notes, onSave, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const isNew = id === 'new'
  const note = notes.find((item) => item.id === id)

  if (!isNew && !note) {
    return <main className="main-content editor-page"><div className="not-found"><h2>Note not found</h2><p>This note may have been deleted.</p><Link to="/" className="button button-primary">Back to notes</Link></div></main>
  }

  function saveNote(values) {
    onSave(isNew ? { ...values, id: crypto.randomUUID(), createdAt: Date.now(), updatedAt: Date.now(), pinned: false, colorIndex: Math.floor(Math.random() * 5) } : { ...note, ...values, updatedAt: Date.now() })
    navigate('/')
  }

  function deleteNote() {
    if (window.confirm('Are you sure you want to delete this note? This cannot be undone.')) {
      onDelete(id)
      navigate('/')
    }
  }

  return (
    <main className="main-content editor-page">
      <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to notes</Link>
      <div className="editor-heading">
        <div><p className="eyebrow">{isNew ? 'A FRESH PAGE' : 'MAKE IT YOURS'}</p><h1>{isNew ? 'Create a note' : 'Edit note'}<span className="heading-period">.</span></h1></div>
        {!isNew && <button className="button button-danger" onClick={deleteNote}><Trash2 size={16} /> Delete</button>}
      </div>
      <NoteForm key={id} initialNote={note} onSave={saveNote} onCancel={() => navigate('/')} />
    </main>
  )
}
