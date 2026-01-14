import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RangeCarousel } from './range-carousel';

describe('RangeCarousel', () => {
  let component: RangeCarousel;
  let fixture: ComponentFixture<RangeCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RangeCarousel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RangeCarousel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
