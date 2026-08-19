import { CurrencyPipe, NgClass, NgIf, NgStyle } from '@angular/common';
import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges
} from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, NgClass, NgIf, NgStyle],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent implements OnInit, OnChanges, OnDestroy {
  @Input({ required: true }) product!: Product;

  priceClass = 'price-mid';
  priceColor = '#b5811d';

  ngOnInit(): void {
    console.log('ProductCardComponent: ngOnInit —', this.product?.title);
    this.applyPriceStyles();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ProductCardComponent: ngOnChanges', changes);
    if (changes['product']) {
      this.applyPriceStyles();
    }
  }

  ngOnDestroy(): void {
    console.log('ProductCardComponent: ngOnDestroy —', this.product?.title);
  }

  private applyPriceStyles(): void {
    const price = this.product?.price ?? 0;

    if (price < 50) {
      this.priceClass = 'price-low';
      this.priceColor = '#2f6d4f';
      return;
    }

    if (price <= 100) {
      this.priceClass = 'price-mid';
      this.priceColor = '#b5811d';
      return;
    }

    this.priceClass = 'price-high';
    this.priceColor = '#a33b3b';
  }
}
