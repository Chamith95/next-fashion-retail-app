import { Product } from './types';

export function filterProductsByCategory(products: Product[], category: string): Product[] {
    console.log(products);
    return products.filter(product => 
    product.category.toLowerCase() === (category.toLowerCase())
  );
}

export function sortProductsByLatest(products: Product[]): Product[] {
  return products.sort((a, b) => b.id - a.id);
}
