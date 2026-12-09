export type Category = "Religious" | "Room Aesthetics" | "Luxury" | "Travel" | "Quotes"

export interface Product {
  id: string
  name: string
  material: string
  price: number
  category: Category
  description: string
  imageUrls: string[]
  bg: string
  borderColor: string
  inStock: boolean
  featured: boolean
  createdAt: string
  updatedAt: string
}
