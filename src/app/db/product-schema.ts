import { Schema } from "mongoose";
import { IProduct } from "../models";

export const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  colors: [String],
  isAvailable: { type: Boolean, default: true }
});