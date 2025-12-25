import { model, models } from "mongoose";
import { IProduct } from "../models";
import { productSchema } from "./product-schema";


export const Product = models.Product || model<IProduct>('Product', productSchema);