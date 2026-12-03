import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'

export default function NoteForm({ initialNote, onSave, onCancel }) {
  const [title, setTitle] = useState(initialNote?.title || '')
  const [content, setContent] = useState(initialNote?.content || '')
  const [error, setError] = useState('')

  useEffect(() => {
    setTitle(initialNote?.title || '')
    setContent(initialNote?.content || '')
  }, [initialNote])

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim() && !content.trim()) {
      setError('Add a title or some content before saving.')
      return
    }
    onSave({ title: title.trim() || 'Untitled note', content: content.trim() })
  }

  return (
    <form className="editor-form" onSubmit={handleSubmit}>
      <label className="field-label" htmlFor="note-title">TITLE</label>
      <input id="note-title" className="title-input" value={title} onChange={(e) => { setTitle(e.target.value); setError('') }} placeholder="Give your note a title..." maxLength={90} />
      <div className="editor-divider" />
      <label className="field-label" htmlFor="note-content">YOUR THOUGHTS</label>
      <textarea id="note-content" className="content-input" value={content} onChange={(e) => { setContent(e.target.value); setError('') }} placeholder="Start writing here..." rows={12} />
      <div className="editor-meta"><span>{content.length} characters</span><span>{content.trim() ? content.trim().split(/\s+/).length : 0} words</span></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        <button type="button" className="button button-quiet" onClick={onCancel}>Cancel</button>
        <button type="submit" className="button button-primary"><Save size={16} /> Save note</button>
      </div>
    </form>
  )
}
