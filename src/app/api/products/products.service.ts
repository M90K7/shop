// services/browser-db-context.service.ts
import { HttpClient } from "@angular/common/http";
import { inject, Injectable, TransferState } from '@angular/core';
import { Products } from '@services/db-context';
import { of } from "rxjs";
import { IProduct, PRODUCTS_KEY } from "../../models";


@Injectable()
export class ProductsService extends Products {

  transferState = inject(TransferState);
  private readonly _http = inject(HttpClient);

  getAll() {
    // اگر دیتا در صندوقچه بود، از همان استفاده کن
    if (this.transferState.hasKey(PRODUCTS_KEY)) {
      const cachedData = this.transferState.get(PRODUCTS_KEY, []);
      this.transferState.remove(PRODUCTS_KEY); // پاکسازی برای جلوگیری از استفاده مجدد
      return of(cachedData);
    }

    // اگر کش نبود (مثلاً کاربر در صفحه چرخیده)، حالا باید از یک API واقعی دیتا بگیرد
    return this._http.get<IProduct[]>('/api/products');
  }

  getById(id: string): Promise<IProduct | null> {
    return Promise.resolve(null);
  }
  create(product: IProduct): Promise<void> {
    return Promise.resolve();
  }
  update(id: string, product: IProduct): Promise<void> {
    return Promise.resolve();
  }
  delete(id: string): Promise<void> {
    return Promise.resolve();
  }

}