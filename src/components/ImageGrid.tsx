import { UnsplashImage } from '../types'

interface ImageGridProps {
  images: UnsplashImage[]
  loading: boolean
  error: string | null
  hasSearched: boolean
  onLoadMore: () => void
  canLoadMore: boolean
}

const ImageGrid = ({ 
  images, 
  loading, 
  error, 
  hasSearched, 
  onLoadMore, 
  canLoadMore 
}: ImageGridProps) => {
  const renderContent = () => {
    if (loading && images.length === 0) {
      return <div className="loading">Searching for images...</div>
    }

    if (error) {
      return <div className="error">{error}</div>
    }

    if (!hasSearched) {
      return <div className="no-results">No Image to show</div>
    }

    if (images.length === 0) {
      return <div className="no-results">No images found</div>
    }

    return (
      <>
        <div className="image-grid">
          {images.map((image) => (
            <div key={image.id} className="image-item">
              <img 
                src={image.urls.regular} 
                alt={image.alt_description || image.description || 'Image'} 
                loading="lazy"
              />
              <div className="image-overlay">
                <h3 className="overlay-text">
                  {image.alt_description || image.description || 'Untitled'}
                </h3>
              </div>
            </div>
          ))}
        </div>
        
        {canLoadMore && (
          <button 
            className="load-more-btn" 
            onClick={onLoadMore}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Load More'}
          </button>
        )}
      </>
    )
  }

  return (
    <section className="main-section">
      {renderContent()}
    </section>
  )
}

export default ImageGrid