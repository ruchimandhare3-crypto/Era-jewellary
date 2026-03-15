import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CustomerorderService } from '../services/customerorder.service';
import { Customerorder } from '../models/customerorder';

@Component({
  selector: 'app-customerorder',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './customerorder.component.html',
  styleUrl: './customerorder.component.css'
})
export class CustomerorderComponent implements OnInit {
  order: Customerorder = new Customerorder();
  productName = '';
  cartIdToDelete: any = null;
  loading = false;
  error = '';
  success = '';

  constructor(private router: Router, private service: CustomerorderService) {}

  ngOnInit(): void {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state || window.history.state;

    if (state?.product) {
      const p = state.product;
      this.order.productid = p.pid || 0;
      this.order.productname = p.productname || '';
      this.order.category = p.category || '';
      this.order.description = p.description || '';
      this.order.price = parseFloat(p.price) || 0;
      this.order.quantity = parseInt(p.quantity) || 1;
      this.order.emailid = p.emailid || localStorage.getItem('semailid') || '';
      this.productName = p.productname || '';
      this.cartIdToDelete = p.cartId || p.id || null;
    } else {
      this.error = 'No product selected. Please add to cart first.';
      setTimeout(() => this.router.navigate(['/jwellary']), 2200);
    }

    if (!this.order.emailid) {
      this.order.emailid = localStorage.getItem('semailid') || '';
    }

    if (!this.order.quantity || this.order.quantity <= 0) {
      this.order.quantity = 1;
    }

    this.order.payment = 'Cash On Delivery';
  }

  get totalAmount(): number {
    const price = Number(this.order.price || 0);
    const qty = Number(this.order.quantity || 1);
    return isNaN(price) || isNaN(qty) ? 0 : price * qty;
  }

  submitOrder(form: any): void {
    this.error = '';
    this.success = '';

    if (!form.valid) {
      this.error = 'Please fill all required fields correctly.';
      return;
    }

    if (!this.order.address || !this.order.address.trim()) {
      this.error = 'Shipping address is required.';
      return;
    }

    if (!this.order.emailid || !this.order.emailid.trim()) {
      this.error = 'Email is required.';
      return;
    }

    if (!this.order.payment || !this.order.payment.trim()) {
      this.error = 'Please choose a payment method.';
      return;
    }

    this.loading = true;
    this.order.price = this.totalAmount;

    const payload = {
      productid: this.order.productid,
      productname: this.order.productname,
      category: this.order.category,
      description: this.order.description,
      address: this.order.address,
      price: this.order.price,
      quantity: this.order.quantity,
      emailid: this.order.emailid,
      payment: this.order.payment
    };

    this.service.addem(payload).subscribe({
      next: (data) => {
        this.loading = false;
        this.success = 'Order placed successfully!';
        if (this.cartIdToDelete) {
          this.service.deleteCart(this.cartIdToDelete).subscribe({
            next: () => console.log('Deleted cart item after order.'),
            error: (err) => console.warn('Failed to delete cart item.', err)
          });
        }
        setTimeout(() => this.router.navigate(['/showcart']), 1800);
      },
      error: (err) => {
        this.loading = false;
        if (err.error && err.error.message) {
          this.error = 'Server error: ' + err.error.message;
        } else if (err.status === 400) {
          this.error = 'Invalid order data. Please verify and retry.';
        } else if (err.status === 500) {
          this.error = 'Internal server error while placing order. Please contact support.';
        } else {
          this.error = 'Failed to place order. Please try again.';
        }
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/showcart']);
  }
}
