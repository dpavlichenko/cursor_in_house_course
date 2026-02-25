import { useState } from 'react'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { Product } from '../../types/product'

const sampleProducts: Product[] = [
  {
    id: '1',
    title: 'Wireless Bluetooth Headphones',
    description: 'High-quality sound with active noise cancellation. 30-hour battery life.',
    price: 129.99,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: { value: 4.5, count: 128 },
    category: 'Electronics',
  },
  {
    id: '2',
    title: 'Minimalist Leather Watch',
    description: 'Handcrafted leather strap with sapphire crystal. Water resistant 50m.',
    price: 249.0,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: { value: 5, count: 89 },
    category: 'Accessories',
  },
  {
    id: '3',
    title: 'Organic Cotton T-Shirt',
    description: 'Sustainable fashion. Soft, breathable fabric. Available in multiple colors.',
    price: 34.99,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    rating: { value: 4.2, count: 256 },
    category: 'Apparel',
  },
]

export function ProductDemo() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('all')
  const [sort, setSort] = useState<string>('default')

  const filtered = sampleProducts
    .filter((p) => {
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase())
      const matchCategory = category === 'all' || p.category === category
      return matchSearch && matchCategory
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      return 0
    })

  const categories = ['all', ...new Set(sampleProducts.map((p) => p.category))]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100">
        Products
      </h1>
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          aria-label="Search products"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          aria-label="Filter by category"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'All' : c}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          aria-label="Sort by"
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={(id) => console.log('Add to cart', id)}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
          No products found.
        </p>
      )}
    </div>
  )
}
