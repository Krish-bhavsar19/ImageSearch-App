import { useState } from 'react'
import './App.css'
import Header from './components/Header.tsx'
import ImageGrid from './components/ImageGrid.tsx'
import { UnsplashImage } from './types.ts'

const ACCESS_KEY = 'pfukYC3wn-tQA6Y1FZUKDj6Wd1FKvh7EFtLyTz7RSpg'

function App() {
  const [images, setImages] = useState<UnsplashImage[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [hasSearched, setHasSearched] = useState(false)

  const fetchImages = async (searchQuery: string, pageNumber: number = 1) => {
    if (!searchQuery.trim()) {
      setError('Please enter a search term')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(searchQuery)}&per_page=28&page=${pageNumber}&client_id=${ACCESS_KEY}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`Failed to fetch images: ${response.statusText}`)
      }

      const data = await response.json()
      
      if (pageNumber === 1) {
        setImages(data.results)
      } else {
        setImages(prev => [...prev, ...data.results])
      }
      
      setTotalPages(data.total_pages)
      setHasSearched(true)
      
      if (data.results.length === 0 && pageNumber === 1) {
        setError('No images found')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      console.error('Error fetching images:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery)
    setPage(1)
    fetchImages(searchQuery, 1)
  }

  const handleLoadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchImages(query, nextPage)
  }

  return (
    <div className="app">
      <Header onSearch={handleSearch} loading={loading} />
      <main>
        <ImageGrid 
          images={images}
          loading={loading}
          error={error}
          hasSearched={hasSearched}
          onLoadMore={handleLoadMore}
          canLoadMore={page < totalPages}
        />
      </main>
    </div>
  )
}

export default App