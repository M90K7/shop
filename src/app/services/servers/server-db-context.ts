import { inject, Injectable, Provider } from "@angular/core";

import { ProductsServer } from "@app/api/products/products.server";
import { DbContext } from "../db-context";


@Injectable()
export class ServerDbContext extends DbContext {

  public products = inject(ProductsServer);

  constructor() {
    super();
  }
}

export const dbContextProvider: Provider[] = [
  ProductsServer,
  { provide: DbContext, useClass: ServerDbContext }
];