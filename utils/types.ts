export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: Category;
  image: string;
}


export enum Category {
  MEN = "men's clothing",
  WOMEN = "women's clothing",
}

export enum cardType {
  BASIC = 'basic',
  DETAILED = 'large',
}

export enum CategoryType {
  MEN = 'men',
  WOMEN = 'women',
}