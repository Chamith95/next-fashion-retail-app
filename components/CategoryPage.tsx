import ProductCard from '@/components/ProductCard';
import { cardType, Product } from '@/utils/types';

interface CategoryPageProps {
  products: Product[];
  title: string;
}

export default function CategoryPage({ products, title }: CategoryPageProps) {
  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-8">{title}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} cardType={cardType.DETAILED} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No {title.toLowerCase()} products found.</p>
        </div>
      )}
    </div>
  );
}
