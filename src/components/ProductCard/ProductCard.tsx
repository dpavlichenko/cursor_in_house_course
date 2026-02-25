import { Product } from '../../types/product'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { RatingStars } from './RatingStars'
import { formatPrice } from '../../utils/helpers'

interface ProductCardProps {
  product: Product
  onAddToCart?: (productId: string) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 md:p-5">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 line-clamp-2 mb-1">
          {product.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
          {product.description}
        </p>
        <RatingStars
          value={product.rating.value}
          count={product.rating.count}
        />
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {formatPrice(product.price)}
          </span>
          <Button
            size="sm"
            onClick={() => onAddToCart?.(product.id)}
            aria-label={`Add ${product.title} to cart`}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  )
}
