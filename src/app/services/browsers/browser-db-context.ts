import { inject, Injectable, Provider } from '@angular/core';
import { ProductsService } from "@app/api/products/products.service";
import { DbContext } from '../db-context';

@Injectable()
export class BrowserDbContext extends DbContext {
  public products = inject(ProductsService);
}


export const dbContextProvider: Provider[] = [
  ProductsService,
  { provide: DbContext, useClass: BrowserDbContext }
];