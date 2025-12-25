import { Observable } from "rxjs";
import { IProduct } from '../models';

export abstract class DbContext {
  public abstract products: Products;
}

export abstract class Entities {
  abstract getAll(): Observable<IProduct[]>;
  abstract getById(id: string): Promise<IProduct | null>;
  abstract create(product: IProduct): Promise<void>;
  abstract update(id: string, product: IProduct): Promise<void>;
  abstract delete(id: string): Promise<void>;
}

export abstract class Products extends Entities {
}