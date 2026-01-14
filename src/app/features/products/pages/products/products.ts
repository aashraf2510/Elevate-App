import { Component, inject } from '@angular/core';
import { ProductServices } from '../../services/product-services';
import { Product } from '../../product.model';
import { MultiRowCarousel } from '../../../../shared/ui/custom-carousels/components/multi-row-carousel/multi-row-carousel';

@Component({
  selector: 'app-products',
  imports: [MultiRowCarousel],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private readonly _productServices = inject(ProductServices);
  products: Product[] = [];

  // ------------- Methods ------------- //
  getAllProducts() {
    this._productServices.getAllProducts().subscribe({
      next: (response) => {
        this.products = response.products;
        console.log(this.products.length);
      },
    });
  }

  // ------------- Lifecycle Hooks ------------- //

  ngOnInit() {
    this.getAllProducts();
  }
}
