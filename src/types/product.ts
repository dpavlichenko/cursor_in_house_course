export interface Rating {
  value: number
  count: number
}

export interface Product {
  id: string
  title: string
  description: string
  price: number
  imageUrl: string
  rating: Rating
  category: string
}
