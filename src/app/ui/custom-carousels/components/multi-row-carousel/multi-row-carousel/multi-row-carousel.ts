import { Component, OnInit } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { Product } from '../../../../../features/products/products.model';

@Component({
  selector: 'app-multi-row-carousel',
  imports: [CarouselModule],
  templateUrl: './multi-row-carousel.html',
  styleUrl: './multi-row-carousel.css',
})
export class MultiRowCarousel implements OnInit {
  
  items:Product[] = [];

  ngOnInit(){
    
  }

}
