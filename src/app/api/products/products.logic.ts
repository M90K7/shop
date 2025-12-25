import { Product } from "@db";
import { useDb } from "../use-db";


export async function getAllProducts() {
  await useDb();
  console.log('Fetching all products');
  return Product.find().exec(); // lean() برای افزایش سرعت و خروجی JSON خالص
}

export async function getProductById(id: string) {
  await useDb();
  console.log(`Fetching product with id: ${id}`);
  return Product.findById(id).exec();
}