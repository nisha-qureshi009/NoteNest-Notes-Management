import { Link } from 'react-router-dom'
import { Pin, ArrowUpRight } from 'lucide-react'

const palette = ['lavender', 'mint', 'peach', 'blue', 'cream']

export default function NoteCard({ note, onTogglePin }) {
  const color = palette[(note.colorIndex || 0) % palette.length]
  const preview = note.content.length > 145 ? `${note.content.slice(0, 145)}…` : note.content
  return (
    <article className={`note-card ${color}`}>
      <div className="note-card-top">
        <span className="note-date">{new Date(note.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        <button className={`pin-button ${note.pinned ? 'is-pinned' : ''}`} onClick={() => onTogglePin(note.id)} aria-label={note.pinned ? 'Unpin note' : 'Pin note'} title={note.pinned ? 'Unpin note' : 'Pin note'}><Pin size={16} /></button>
      </div>
      <Link to={`/note/${note.id}`} className="note-card-content">
        <h3>{note.title || 'Untitled note'}</h3>
        <p>{preview || 'No additional text...'}</p>
      </Link>
      <div className="note-card-bottom">
        <span>{note.content.trim() ? `${note.content.trim().split(/\s+/).length} words` : 'Empty note'}</span>
        <Link to={`/note/${note.id}`} className="open-note" aria-label={`Open ${note.title}`}><ArrowUpRight size={17} /></Link>
      </div>
    </article>
  )
}
