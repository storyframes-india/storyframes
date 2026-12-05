import { promises as fs } from "fs"
import path from "path"
import { Product } from "@/types"

const DATA_FILE = path.join(process.cwd(), "data", "products.json")

async function readProducts(): Promise<Product[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8")
    return JSON.parse(raw) as Product[]
  } catch {
    return []
  }
}

async function writeProducts(products: Product[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf-8")
}

export async function getProducts(): Promise<Product[]> {
  return readProducts()
}

export async function getProduct(id: string): Promise<Product | null> {
  const products = await readProducts()
  return products.find((p) => p.id === id) ?? null
}

export async function createProduct(
  data: Omit<Product, "id" | "createdAt" | "updatedAt">
): Promise<Product> {
  const products = await readProducts()
  const now = new Date().toISOString()
  const newProduct: Product = {
    ...data,
    id: Date.now().toString(),
    createdAt: now,
    updatedAt: now,
  }
  products.push(newProduct)
  await writeProducts(products)
  return newProduct
}

export async function updateProduct(
  id: string,
  data: Partial<Omit<Product, "id" | "createdAt">>
): Promise<Product | null> {
  const products = await readProducts()
  const idx = products.findIndex((p) => p.id === id)
  if (idx === -1) return null
  products[idx] = { ...products[idx], ...data, updatedAt: new Date().toISOString() }
  await writeProducts(products)
  return products[idx]
}

export async function deleteProduct(id: string): Promise<boolean> {
  const products = await readProducts()
  const filtered = products.filter((p) => p.id !== id)
  if (filtered.length === products.length) return false
  await writeProducts(filtered)
  return true
}
