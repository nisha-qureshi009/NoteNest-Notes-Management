import { NavLink } from 'react-router-dom'
import { Files, Pin, Lightbulb } from 'lucide-react'

export default function Sidebar({ total, pinned }) {
  return (
    <aside className="sidebar">
      <p className="side-label">WORKSPACE</p>
      <nav className="side-nav">
        <NavLink to="/" end className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}>
          <Files size={18} /><span>All notes</span><span className="side-count">{total}</span>
        </NavLink>
        <NavLink to="/?filter=pinned" className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}>
          <Pin size={18} /><span>Pinned</span><span className="side-count">{pinned}</span>
        </NavLink>
      </nav>
      <div className="sidebar-tip">
        <span className="tip-icon"><Lightbulb size={17} /></span>
        <strong>A little reminder</strong>
        <p>Great ideas are worth keeping. Capture them before they disappear.</p>
      </div>
      <div className="sidebar-footer">MADE FOR YOUR EVERYDAY IDEAS</div>
    </aside>
  )
}
