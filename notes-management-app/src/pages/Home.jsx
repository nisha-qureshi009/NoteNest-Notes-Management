import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Plus, FileText, SearchX, Sparkles, Pin, Clock3, Github, Linkedin, ExternalLink } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import NoteCard from '../components/NoteCard'

export default function Home({ notes, onTogglePin }) {
  const [search, setSearch] = useState('')
  const [params] = useSearchParams()
  const pinnedOnly = params.get('filter') === 'pinned'
  const visibleNotes = useMemo(() => notes
    .filter((note) => !pinnedOnly || note.pinned)
    .filter((note) => `${note.title} ${note.content}`.toLowerCase().includes(search.toLowerCase().trim()))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt), [notes, pinnedOnly, search])
  const pinnedCount = notes.filter((note) => note.pinned).length
  const wordsCount = notes.reduce((sum, note) => sum + (note.content.trim() ? note.content.trim().split(/\s+/).length : 0), 0)

  return (
    <main className="main-content">
      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="welcome-kicker"><Sparkles size={13} /> YOUR PERSONAL THINKING SPACE</span>
          <h1>Good ideas deserve<br /><span>a place to live.</span></h1>
          <p>Capture a thought, keep a plan, or save a little inspiration. It all starts here.</p>
          <Link to="/note/new" className="button button-primary"><Plus size={17} /> Create a note</Link>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="floating-note note-back"><span></span><i></i><i></i><i></i></div>
          <div className="floating-note note-front"><Sparkles size={18}/><b>Your next<br/>big idea.</b><small>Start anywhere.</small></div>
          <div className="glow-dot"></div>
        </div>
      </section>

      <section className="stats-row" aria-label="Notes overview">
        <div className="stat-card"><span className="stat-icon purple"><FileText size={17}/></span><div><strong>{notes.length}</strong><span>Total notes</span></div><small>IN YOUR SPACE</small></div>
        <div className="stat-card"><span className="stat-icon cyan"><Pin size={17}/></span><div><strong>{pinnedCount}</strong><span>Pinned notes</span></div><small>QUICK ACCESS</small></div>
        <div className="stat-card"><span className="stat-icon amber"><Clock3 size={17}/></span><div><strong>{wordsCount}</strong><span>Words captured</span></div><small>IDEAS & THOUGHTS</small></div>
      </section>

      <div className="section-heading">
        <div><p className="eyebrow">YOUR COLLECTION</p><h2>{pinnedOnly ? 'Pinned notes' : 'All notes'}<span>.</span></h2></div>
        <span className="results-count">{visibleNotes.length} {visibleNotes.length === 1 ? 'note' : 'notes'}</span>
      </div>
      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <span className="sort-caption">Recently updated <span>↓</span></span>
      </div>
      {visibleNotes.length > 0 ? (
        <section className="notes-grid" aria-label="Your notes">
          {visibleNotes.map((note) => <NoteCard key={note.id} note={note} onTogglePin={onTogglePin} />)}
        </section>
      ) : (
        <section className="empty-state">
          <div className="empty-icon">{search ? <SearchX size={27} /> : <FileText size={27} />}</div>
          <h2>{search ? 'No notes found' : pinnedOnly ? 'Nothing pinned yet' : 'Your collection is waiting'}</h2>
          <p>{search ? 'Try another keyword or clear your search.' : pinnedOnly ? 'Pin a note to keep it easy to find.' : 'Create your first note and give your ideas a home.'}</p>
          {!search && !pinnedOnly && <Link className="button button-primary" to="/note/new"><Plus size={17} /> Create your first note</Link>}
        </section>
      )}
    </main>
  )
}
