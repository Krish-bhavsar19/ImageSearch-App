import { useState, FormEvent } from 'react'

interface HeaderProps {
  onSearch: (query: string) => void
  loading: boolean
}

const Header = ({ onSearch, loading }: HeaderProps) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim())
    }
  }

  const handleSearchClick = () => {
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim())
    }
  }

  return (
    <header>
      <div className="head">
        <h1>Image Search App</h1>
      </div>
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search Image"
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            disabled={loading}
          />
          <span 
            className="material-symbols-outlined search-icon"
            onClick={handleSearchClick}
          >
            search
          </span>
        </div>
      </form>
    </header>
  )
}

export default Header