import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit, OnDestroy {
  private readonly productService = inject(ProductService);
  private productsSubscription?: Subscription;

  products: Product[] = [];
  isLoading = false;
  errorMessage = '';
  showProducts = true;

  ngOnInit(): void {
    console.log('ProductListComponent: ngOnInit — loading products');
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.products = [];

    this.productsSubscription?.unsubscribe();
    this.productsSubscription = this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products ?? [];
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.products = [];
        this.errorMessage = this.resolveError(error);
      }
    });
  }

  toggleProducts(): void {
    this.showProducts = !this.showProducts;
  }

  ngOnDestroy(): void {
    console.log('ProductListComponent: ngOnDestroy — unsubscribing from product API');
    this.productsSubscription?.unsubscribe();
  }

  private resolveError(error: HttpErrorResponse): string {
    if (error.status === 0) {
      return 'Unable to reach the Fake Store API. Please try again.';
    }

    return 'Failed to load products. Please try again.';
  }
}
