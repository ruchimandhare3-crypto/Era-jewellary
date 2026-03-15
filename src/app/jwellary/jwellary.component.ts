import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Jproduct } from '../models/jproduct';
import { JproductService } from '../services/jproduct.service';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { Cart } from '../models/cart';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jwellary.component.html',
  styleUrl: './jwellary.component.css'
})
export class JwellaryComponent implements OnInit, OnDestroy {
  products: Jproduct[] = [];
  filteredProducts: Jproduct[] = [];
  selectedCategory: string = '';
  selectedSubcategory: string = '';
  semail = localStorage.getItem('semailid');
  likedProducts: Set<number> = new Set();
  successMessage: string = '';
  errorMessage: string = '';
  isAdding: boolean = false;
  private destroy$ = new Subject<void>();
  private readonly WISHLIST_KEY = 'wishlist_products';

  // Subcategories mapping
  subcategories: { [key: string]: string[] } = {
    'Diamond': ['Necklace', 'Earring', 'Bracelet', 'engagment'],
    'Gold': ['Necklace', 'Earring',  'Bracelet', 'Bangle'],
    'platenium': ['Pendant',  'Earring', 'Bracelet', 'engagment']
  };

  getSubcategories(): string[] {
    return this.selectedCategory && this.subcategories[this.selectedCategory] 
      ? this.subcategories[this.selectedCategory] 
      : [];
  }

  constructor(private productService: JproductService, private router: Router, private cartService: CartService) {}

  ngOnInit(): void {
    this.loadWishlist();
    this.loadProducts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadWishlist(): void {
    const wishlist = localStorage.getItem(this.WISHLIST_KEY);
    if (wishlist) {
      const productIds = JSON.parse(wishlist);
      this.likedProducts = new Set(productIds);
    }
  }

  private saveWishlist(): void {
    const wishlistArray = Array.from(this.likedProducts);
    localStorage.setItem(this.WISHLIST_KEY, JSON.stringify(wishlistArray));
  }

  toggleLike(product: Jproduct): void {
    if (!product.pid) return;
    
    if (this.likedProducts.has(product.pid)) {
      this.likedProducts.delete(product.pid);
    } else {
      this.likedProducts.add(product.pid);
    }
    this.saveWishlist();
  }

  isLiked(product: Jproduct): boolean {
    return product.pid ? this.likedProducts.has(product.pid) : false;
  }

  private loadProducts(): void {
    this.productService.getallemps()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        if (data && data.length > 0) {
          this.products = data;
          this.filteredProducts = [...this.products];
        }
      });
  }

  filterProducts(): void {
    this.selectedSubcategory = ''; // Reset subcategory when main category changes
    this.applyFilters();
  }

  selectSubcategory(subcategory: string): void {
    this.selectedSubcategory = subcategory;
    this.applyFilters();
  }

  public applyFilters(): void {
    this.filteredProducts = this.products.filter(product => {
      let matchesCategory = true;
      let matchesSubcategory = true;

      // Filter by main category
      if (this.selectedCategory) {
        matchesCategory = product.categories?.toLowerCase().includes(this.selectedCategory.toLowerCase());
      }

      // Filter by subcategory if selected
      if (this.selectedSubcategory) {
        matchesSubcategory = product.productname?.toLowerCase().includes(this.selectedSubcategory.toLowerCase()) ||
                           product.description?.toLowerCase().includes(this.selectedSubcategory.toLowerCase());
      }

      return matchesCategory && matchesSubcategory;
    });
  }

  gotocart(product: Jproduct): void {
    const emailid = localStorage.getItem('semailid') || '';
    const jproductWithEmail = { ...product, emailid };
    this.router.navigate(['/cart'], { state: { jproduct: jproductWithEmail } });
  }

  /** Quick add directly from listing and show message */
  quickAddToCart(product: Jproduct, qty: number = 1): void {
    this.successMessage = '';
    this.errorMessage = '';

    const emailid = localStorage.getItem('semailid');
    if (!emailid) {
      this.errorMessage = 'Please login to add items to cart';
      return;
    }

    const cart = new Cart();
    cart.emailid = emailid;
    cart.productname = product.productname;
    cart.price = parseFloat(product.price) || 0;
    cart.quantity = qty;
    cart.pid = product.pid;

    this.isAdding = true;
    this.cartService.addem(cart).subscribe({
      next: data => {
        this.isAdding = false;
        this.successMessage = '✓ Product added to cart';
        // navigate to cart page with the product info so cart form can prefill
        const jproductWithEmail = { ...product, emailid, quantity: qty };
        this.router.navigate(['/cart'], { state: { jproduct: jproductWithEmail } });
      },
      error: err => {
        this.isAdding = false;
        console.error('Quick add error', err);
        this.errorMessage = 'Failed to add to cart. Try again.';
        setTimeout(() => (this.errorMessage = ''), 3000);
      }
    });
  }

  buyNow(product: Jproduct): void {
    const emailid = localStorage.getItem('semailid');
    if (!emailid) {
      this.errorMessage = 'Please login to buy now';
      return;
    }

    if (!product.pid) {
      this.errorMessage = 'Invalid product selected';
      return;
    }

    // Fetch fresh product data from server
    this.productService.search(product.pid).subscribe({
      next: (freshProduct) => {
        // Navigate to customer order page with fresh product data
        const productData = { ...freshProduct, quantity: 1 };
        this.router.navigate(['/customerorder'], { state: { product: productData } });
      },
      error: (error) => {
        console.error('Error fetching product data:', error);
        this.errorMessage = 'Failed to load product details. Please try again.';
        setTimeout(() => (this.errorMessage = ''), 3000);
      }
    });
  }
}

