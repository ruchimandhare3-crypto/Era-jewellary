import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerorderService } from '../services/customerorder.service';
import { Customerorder } from '../models/customerorder';

@Component({
  selector: 'app-myorder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './myorder.component.html',
  styleUrl: './myorder.component.css'
})
export class MyorderComponent implements OnInit {
  orders: Customerorder[] = [];
  loading = true;
  error = '';
  emailid = '';

  constructor(private cs: CustomerorderService) {}

  ngOnInit(): void {
    this.emailid = localStorage.getItem('semailid') || '';
    if (!this.emailid) {
      this.error = 'Please log in to view your orders.';
      this.loading = false;
      return;
    }

    this.cs.getOrders().subscribe({
      next: (data) => {
        this.orders = (data || []).filter(o => o.emailid?.toLowerCase?.() === this.emailid?.toLowerCase?.());
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load orders:', err);
        this.error = 'Failed to load your orders. Please try again.';
        this.loading = false;
      }
    });
  }
}
