import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-box">
      <Search size={18} />
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search your notes..." aria-label="Search notes" />
      {value && <button type="button" className="icon-button search-clear" onClick={() => onChange('')} aria-label="Clear search"><X size={16} /></button>}
      <kbd>⌘ K</kbd>
    </label>
  )
}
