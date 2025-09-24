import { ProductCategory } from "../entities/product.entity";
export class CreateProductDto {
    name: string;
  brand: string;
  price: number;
  quantity: number;
  category: ProductCategory;
}
