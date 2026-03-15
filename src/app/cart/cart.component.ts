import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';
import { Cart } from '../models/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  jproduct: any;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  showCartForm: boolean = false;
  Math = Math; // Expose Math to template

  constructor(private router: Router, private cs: CartService) {
    const nav = this.router.getCurrentNavigation();
    this.jproduct = nav?.extras?.state?.['jproduct'];
  }

  ngOnInit(): void {
    // Validate user is logged in
    const emailid = localStorage.getItem('semailid');
    if (!emailid) {
      this.errorMessage = 'Please login to add items to cart';
      setTimeout(() => {
        this.router.navigate(['/log']);
      }, 2000);
      return;
    }

    // Check if product was passed
    this.jproduct.emailid = emailid;

    if (!this.jproduct || !this.jproduct.productname) {
      this.errorMessage = 'No product selected. Redirecting to products...';
      setTimeout(() => {
        this.router.navigate(['/jwellary']);
      }, 2000);
      return;
    }

    // Initialize quantity if not set
    if (!this.jproduct.quantity) {
      this.jproduct.quantity = 1;
    }

    this.showCartForm = true;
  }

  get amount(): number {
    const price = parseFloat(this.jproduct?.price || 0);
    const quantity = parseInt(this.jproduct?.quantity || 1);
    return isNaN(price) || isNaN(quantity) ? 0 : price * quantity;
  }

  validateForm(): boolean {
    this.errorMessage = '';

    if (!this.jproduct.emailid || !this.jproduct.emailid.trim()) {
      this.errorMessage = 'Email is required';
      return false;
    }

    if (!this.jproduct.productname || !this.jproduct.productname.trim()) {
      this.errorMessage = 'Product name is required';
      return false;
    }

    const quantity = parseInt(this.jproduct.quantity || 0);
    if (isNaN(quantity) || quantity <= 0) {
      this.errorMessage = 'Quantity must be at least 1';
      return false;
    }

    const price = parseFloat(this.jproduct.price || 0);
    if (isNaN(price) || price <= 0) {
      this.errorMessage = 'Invalid product price';
      return false;
    }

    return true;
  }

  submitToCart(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const cart = new Cart();
    cart.emailid = this.jproduct.emailid.trim();
    cart.productname = this.jproduct.productname.trim();
   cart.category = this.jproduct.categories;
    cart.price = parseFloat(this.jproduct.price);
    cart.quantity = parseInt(this.jproduct.quantity);
  

    console.log('Submitting to cart:', cart);

    this.cs.addem(cart).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.successMessage = '✓ Product added to cart successfully!';
        console.log('Cart response:', data);
        
        // Redirect to home after success
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 2000);
      },
      error: (err) => {
        this.isLoading = false;
        
        
        if (err.status === 400) {
          this.errorMessage = 'Invalid cart data. Please check all fields.';
        } else if (err.status === 500) {
          this.errorMessage = 'Server error. Please try again later.';
        } else {
          this.errorMessage = 'Failed to add to cart. Please check your connection and try again.';
        }
      }
    });
  }

  continueShopping(): void {
    this.router.navigate(['/jwellary']);
  }

  goHome(): void {
    this.router.navigate(['/']);
  }
}