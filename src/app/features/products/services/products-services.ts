import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ProductsResponse } from '../products.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductsServices {
  private readonly _apiUrl = "https://flower.elevateegy.com/api/v1";
  private readonly _productsEndpoint = "products";
  private readonly _httpClient = inject(HttpClient);

  getAllProducts():Observable<ProductsResponse>{
    return this._httpClient.get<ProductsResponse>(`${this._apiUrl}/${this._productsEndpoint}`);
  }

}
