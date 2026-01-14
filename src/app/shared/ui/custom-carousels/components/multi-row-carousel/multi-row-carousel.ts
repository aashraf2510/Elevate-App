import { Component, computed, effect, inject, input, PLATFORM_ID, signal } from '@angular/core';
import { Carousel, CarouselModule, CarouselPassThrough } from 'primeng/carousel';
import { PassThroughContext } from 'primeng/api';
import { Product } from '../../../../../features/products/product.model';
import { ButtonModule } from 'primeng/button';
import { isPlatformBrowser } from '@angular/common';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-multi-row-carousel',
  imports: [CarouselModule, ButtonModule, NgOptimizedImage],
  templateUrl: './multi-row-carousel.html',
  styleUrl: './multi-row-carousel.css',
  host: { ngSkipHydration: 'true' },
})
export class MultiRowCarousel {
  responsiveOptions: any[] | undefined;
  items = input<Product[]>([]);
  rows = input<number>(2);
  itemsPerRow = input<number>(4);
  private platformId = inject(PLATFORM_ID);
  screenWidth = signal(isPlatformBrowser(this.platformId) ? window.innerWidth : 1200);
  handleResize: any;

  // ------------- Methods ------------- //

  addWindowsResizeListener() {
    if (isPlatformBrowser(this.platformId)) {
      this.handleResize = () => {
        this.screenWidth.set(window.innerWidth);
      };

      window.addEventListener('resize', this.handleResize);
    }
  }

  getLayout() {
    this.responsiveOptions = [
      {
        breakpoint: '1400px',
        numVisible: 1,
        numScroll: 1,
      },
      {
        breakpoint: '1199px',
        numVisible: 1,
        numScroll: 1,
      },
      {
        breakpoint: '767px',
        numVisible: 1,
        numScroll: 1,
      },
      {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1,
      },
    ];
  }

  // ------------ Items Options Computed ------------- //

  responsiveItemsPerRow = computed(() => {
    const width = this.screenWidth();
    const baseItems = this.itemsPerRow();

    if (width < 640) return 1;
    if (width < 768) return 2;
    if (width < 1024) return 3;
    return baseItems;
  });
  responsiveRows = computed(() => {
    const width = this.screenWidth();
    const baseRows = this.rows();

    if (width < 640) return 1;
    if (width < 1024) return 2;
    return baseRows;
  });
  itemsPerPage = computed(() => {
    const perPage = this.responsiveRows() * this.responsiveItemsPerRow();
    return perPage;
  });

  pt = computed<CarouselPassThrough>(() => ({
    hooks: {
      onInit: () => {
        console.log('Carousel Initialized');
      },
    },
    item: {
      class: '!grid gap-4',
      style: {
        'grid-template-columns': `repeat(${this.responsiveItemsPerRow()}, minmax(0, 1fr))`,
        'grid-auto-flow': 'row',
        'grid-auto-rows': 'min-content',
      },
    },
    indicator: {
      class: 'custom-indicator',
    },
    indicatorButton: (context: any) => {
      return {
        class: [
          { '!bg-orange-500 !w-[30px] !h-[8px]': context.context.highlighted },
          '!bg-gray-300 !w-[8px] !h-[8px]',
        ],
      };
    },
  }));

  itemsGroup = computed(() => {
    const pageSize = this.itemsPerPage();
    const allItems = this.items();
    const grouped: Product[][] = [];
    for (let i = 0; i < allItems.length; i += pageSize) {
      grouped.push(allItems.slice(i, i + pageSize));
    }
    return grouped;
  });

  // ------------- Lifecycle Hooks ------------- //

  ngOnInit() {
    this.addWindowsResizeListener();
    this.getLayout();
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('resize', this.handleResize);
    }
  }
}
