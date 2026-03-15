import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';
import { Cart } from '../models/cart';

@Component({
  selector: 'app-showcart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './showcart.component.html',
  styleUrl: './showcart.component.css'
})
export class ShowcartComponent implements OnInit {
  cartItems: Cart[] = [];
  loading = true;
  errorMessage = '';
  emailid = '';

  constructor(private router: Router, private cs: CartService) {
    this.emailid = localStorage.getItem('semailid') || '';
  }

  ngOnInit(): void {
    if (!this.emailid) {
      this.errorMessage = 'Please log in to view your cart.';
      this.loading = false;
      return;
    }

    this.loadCartItems();
  }

  loadCartItems() {
    this.loading = true;
    this.errorMessage = '';

    this.cs.findAllByEmailid(this.emailid).subscribe({
      next: (data) => {
        this.cartItems = data || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading cart items:', err);
        this.errorMessage = 'Failed to load cart items. Please try again later.';
        this.loading = false;
      }
    });
  }

  get totalAmount(): number {
    return this.cartItems.reduce((sum, item) => {
      const price = parseFloat(item.price as any) || 0;
      const qty = parseInt(item.quantity as any) || 0;
      return sum + price * qty;
    }, 0);
  }

  buyNow(item: Cart) {
    if (!item.pid) {
      this.errorMessage = 'Cannot buy this item right now. Missing product ID.';
      return;
    }

    this.router.navigate(['/customerorder'], {
      state: {
        product: {
          pid: item.pid,
          price: item.price,
          quantity: item.quantity,
          productname: item.productname,
          description: item.description,
          category: item.category,
          emailid: item.emailid,
          cartId: item.id
        }
      }
    });
  }

  removeItem(item: Cart) {
    if (!item.id) {
      return;
    }

    this.cs.del(item.id).subscribe({
      next: () => {
        this.cartItems = this.cartItems.filter((c) => c.id !== item.id);
      },
      error: (err) => {
        console.error('Error deleting cart item:', err);
        this.errorMessage = 'Failed to remove item. Please try again.';
      }
    });
  }

  continueShopping() {
    this.router.navigate(['/jwellary']);
  }
}
