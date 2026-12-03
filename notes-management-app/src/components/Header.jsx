import { Link, useLocation } from 'react-router-dom'
import { BookOpen, Plus } from 'lucide-react'

export default function Header() {
  const location = useLocation()
  const isEditor = location.pathname.startsWith('/note')
  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="NoteNest home">
        <span className="brand-mark"><BookOpen size={20} /></span>
        <span>note<span className="brand-accent">nest</span></span>
      </Link>
      <div className="topbar-right">
        <span className="topbar-caption">Your thoughts, in one place.</span>
        {!isEditor && <Link className="button button-primary header-add" to="/note/new"><Plus size={17} /> New note</Link>}
      </div>
    </header>
  )
}
