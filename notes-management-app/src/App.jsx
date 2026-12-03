import { Routes, Route } from 'react-router-dom'
import { useLocalStorage } from './hooks/useLocalStorage'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import NoteEditor from './pages/NoteEditor'

export default function App() {
  const [notes, setNotes] = useLocalStorage('notenest-notes', [])

  function saveNote(note) {
    setNotes((current) => {
      const exists = current.some((item) => item.id === note.id)
      return exists ? current.map((item) => item.id === note.id ? note : item) : [note, ...current]
    })
  }

  function deleteNote(id) {
    setNotes((current) => current.filter((note) => note.id !== id))
  }

  function togglePin(id) {
    setNotes((current) => current.map((note) => note.id === id ? { ...note, pinned: !note.pinned, updatedAt: Date.now() } : note))
  }

  return (
    <div className="app-shell">
      <Header />
      <div className="workspace">
        <Sidebar total={notes.length} pinned={notes.filter((note) => note.pinned).length} />
        <Routes>
          <Route path="/" element={<Home notes={notes} onTogglePin={togglePin} />} />
          <Route path="/note/:id" element={<NoteEditor notes={notes} onSave={saveNote} onDelete={deleteNote} />} />
          <Route path="*" element={<main className="main-content not-found"><h1>Page not found</h1><a className="button button-primary" href="/">Go home</a></main>} />
        </Routes>
      </div>
      <footer className="mobile-footer">NoteNest <span>·</span> Keep your ideas close</footer>
    </div>
  )
}
