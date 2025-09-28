import CategoryPage from '@/components/CategoryPage';
import { fetchProducts } from '@/lib/api';
import { sortProductsByLatest, filterProductsByCategory } from '@/utils/helpers';
import { Category } from '@/utils/types';

export default async function MensClothingPage() {
  const allProducts = await fetchProducts();
  const sortedProducts = sortProductsByLatest(allProducts);
  const mensProducts = filterProductsByCategory(sortedProducts, Category.MEN);

  return (
    <CategoryPage
      products={mensProducts}
      title="Men's Clothing"
    />
  );
}
