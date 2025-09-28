import CategoryPage from '@/components/CategoryPage';
import { fetchProducts } from '@/lib/api';
import { sortProductsByLatest, filterProductsByCategory } from '@/utils/helpers';
import { Category } from '@/utils/types';

export default async function WomensClothingPage() {
  const allProducts = await fetchProducts();
  const sortedProducts = sortProductsByLatest(allProducts);
  const womensProducts = filterProductsByCategory(sortedProducts, Category.WOMEN);

  return (
    <CategoryPage
      products={womensProducts}
      title="Women's Clothing"
    />
  );
}
