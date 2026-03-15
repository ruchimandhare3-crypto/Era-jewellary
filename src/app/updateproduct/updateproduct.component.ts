import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Jproduct } from '../models/jproduct';
import { ActivatedRoute, Router } from '@angular/router';
import { JproductService } from '../services/jproduct.service';

@Component({
  selector: 'app-updateproduct',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './updateproduct.component.html',
  styleUrl: './updateproduct.component.css'
})
export class UpdateproductComponent implements OnInit {
  jproduct: Jproduct = new Jproduct();
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  isLoadingProduct: boolean = false;
  productNotFound: boolean = false;

  constructor(private route: ActivatedRoute, private cs: JproductService, public router: Router) {
    this.jproduct.pid = route.snapshot.params["pid"];
  }

  ngOnInit(): void {
    console.log('Update product component initialized');
    console.log('Product ID:', this.jproduct.pid);
    
    if (!this.jproduct.pid) {
      this.errorMessage = 'Product ID not found. Redirecting...';
      console.error('No product ID found');
      setTimeout(() => this.router.navigate(['/jwellary']), 2000);
      return;
    }

    this.loadProduct();
  }

  loadProduct(): void {
    this.isLoadingProduct = true;
    this.errorMessage = '';

    console.log('Loading product with ID:', this.jproduct.pid);

    this.cs.search(this.jproduct.pid).subscribe({
      next: (data: Jproduct) => {
        this.isLoadingProduct = false;
        console.log('Product loaded successfully:', data);
        if (data != null) {
          this.jproduct = data;
          this.productNotFound = false;
        } else {
          this.productNotFound = true;
          this.errorMessage = 'Product not found.';
        }
      },
      error: (err) => {
        this.isLoadingProduct = false;
        this.productNotFound = true;
        this.errorMessage = 'Failed to load product. Please try again.';
        console.error('Error loading product:', err);
      }
    });
  }

  validateForm(): boolean {
    this.errorMessage = '';

    if (!this.jproduct.productname || !this.jproduct.productname.trim()) {
      this.errorMessage = 'Product name is required';
      return false;
    }

    if (!this.jproduct.price || parseFloat(this.jproduct.price) <= 0) {
      this.errorMessage = 'Please enter a valid price greater than 0';
      return false;
    }

    if (!this.jproduct.description || !this.jproduct.description.trim()) {
      this.errorMessage = 'Description is required';
      return false;
    }

    if (!this.jproduct.photo || !this.jproduct.photo.trim()) {
      this.errorMessage = 'Photo URL is required';
      return false;
    }

    if (!this.jproduct.categories || !this.jproduct.categories.trim()) {
      this.errorMessage = 'Category is required';
      return false;
    }

    return true;
  }

  submitdata(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.cs.update(this.jproduct.pid, this.jproduct).subscribe({
      next: (data) => {
        this.isLoading = false;
        if (data != null) {
          this.successMessage = '✓ Product updated successfully!';
          console.log('Product updated:', data);
          
          // Redirect after 2 seconds
          setTimeout(() => {
            this.router.navigate(['/jwellary']);
          }, 2000);
        } else {
          this.errorMessage = 'Failed to update product. Please try again.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Error updating product:', err);
        
        if (err.status === 400) {
          this.errorMessage = 'Invalid product data. Please check all fields.';
        } else if (err.status === 404) {
          this.errorMessage = 'Product not found.';
        } else if (err.status === 500) {
          this.errorMessage = 'Server error. Please try again later.';
        } else {
          this.errorMessage = 'Failed to update product. Please check your connection.';
        }
      }
    });
  }
}
