export interface UnsplashImage {
  id: string
  urls: {
    regular: string
    small: string
    thumb: string
  }
  alt_description: string | null
  description: string | null
  user: {
    name: string
    username: string
  }
  links: {
    html: string
  }
}

export interface UnsplashResponse {
  results: UnsplashImage[]
  total: number
  total_pages: number
}