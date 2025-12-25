import { inject, Injectable, TransferState } from "@angular/core";
import { IProduct, PRODUCTS_KEY } from "@models";
import { Products } from "@services/db-context";
import { from, tap } from "rxjs";
import { getAllProducts } from "./products.logic";

@Injectable()
export class ProductsServer extends Products {

  transferState = inject(TransferState);

  constructor() {
    super();
    console.log('ServerProducts initialized');
  }

  getAll() {
    return from(getAllProducts()).pipe(
      tap((res) => {
        this.transferState.set(PRODUCTS_KEY, res);
      })
    );
  }

  getById(id: string): Promise<IProduct | null> {
    throw new Error('Method not implemented.');
  }
  create(product: IProduct): Promise<void> {
    throw new Error('Method not implemented.');
  }
  update(id: string, product: IProduct): Promise<void> {
    throw new Error('Method not implemented.');
  }
  delete(id: string): Promise<void> {
    throw new Error('Method not implemented.');
  }

}