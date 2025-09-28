import ProductCard from '@/components/ProductCard';
import CategoryTile from '@/components/CategoryTile';
import { fetchProducts } from '@/lib/api';
import { sortProductsByLatest } from '@/utils/helpers';
import { cardType, CategoryType } from '@/utils/types';

export default async function Home() {
  const allProducts = await fetchProducts();
  const sortedProducts = sortProductsByLatest(allProducts);
  const flashSaleProducts = sortedProducts.slice(0, 8);

  return (
    <>
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Flash Sale</h2>
        <div className="flex gap-6 overflow-x-auto pb-4">
          {flashSaleProducts.map((product) => (
            <div key={product.id} className="flex-shrink-0">
              <ProductCard product={product} cardType={cardType.BASIC} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CategoryTile 
            title="Men&apos;s Clothing" 
            href="/mens-clothing" 
            type={CategoryType.MEN}
          />
          <CategoryTile 
            title="Women&apos;s Clothing" 
            href="/womens-clothing" 
            type={CategoryType.WOMEN}
          />
        </div>
      </section>
    </>
  );
}
