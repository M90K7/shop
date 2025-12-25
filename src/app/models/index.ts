import { makeStateKey } from "@angular/core";
import { Document } from 'mongoose';

export const PRODUCTS_KEY = makeStateKey<IProduct[]>('products_list');

export interface IProduct extends Document {
  name: string;
  brand: string;
  price: number;
  colors: string[];
  isAvailable: boolean;
}