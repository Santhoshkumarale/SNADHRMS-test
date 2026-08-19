import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CreateProductPayload, Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-add-product',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly productService = inject(ProductService);
  private submitSubscription?: Subscription;

  isSubmitting = false;
  submitted = false;
  errorMessage = '';
  payload: CreateProductPayload | null = null;
  apiResponse: Product | null = null;

  readonly categories = [
    'electronics',
    'jewelery',
    "men's clothing",
    "women's clothing"
  ];

  readonly productForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    price: [null as number | null, [Validators.required, Validators.min(0.01)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    category: ['', Validators.required],
    image: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/i)]]
  });

  ngOnInit(): void {
    console.log('AddProductComponent: ngOnInit');
  }

  get title() {
    return this.productForm.controls.title;
  }

  get price() {
    return this.productForm.controls.price;
  }

  get description() {
    return this.productForm.controls.description;
  }

  get category() {
    return this.productForm.controls.category;
  }

  get image() {
    return this.productForm.controls.image;
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.apiResponse = null;
    this.payload = null;

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const payload: CreateProductPayload = {
      title: this.title.value ?? '',
      price: Number(this.price.value),
      description: this.description.value ?? '',
      category: this.category.value ?? '',
      image: this.image.value ?? ''
    };

    this.payload = payload;
    this.isSubmitting = true;

    this.submitSubscription?.unsubscribe();
    this.submitSubscription = this.productService.addProduct(payload).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.apiResponse = response;
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting = false;
        this.errorMessage =
          error.status === 0
            ? 'Unable to reach the Fake Store API. Please try again.'
            : 'Failed to add the product. Please try again.';
      }
    });
  }

  ngOnDestroy(): void {
    console.log('AddProductComponent: ngOnDestroy — cleaning up submit request');
    this.submitSubscription?.unsubscribe();
  }
}
