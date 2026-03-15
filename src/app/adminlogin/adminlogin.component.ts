import { Component } from '@angular/core';
import { Adminlogin } from '../models/adminlogin';
import { AdminloginService } from '../services/adminlogin.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-adminlogin',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './adminlogin.component.html',
  styleUrl: './adminlogin.component.css'
})
export class AdminloginComponent {
  adl: Adminlogin = new Adminlogin();
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(private ad: AdminloginService, private router: Router) { }

  validateForm(): boolean {
    this.errorMessage = '';

    if (!this.adl.emailid || !this.adl.emailid.trim()) {
      this.errorMessage = 'Email is required';
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.adl.emailid)) {
      this.errorMessage = 'Please enter a valid email address';
      return false;
    }

    if (!this.adl.password || !this.adl.password.trim()) {
      this.errorMessage = 'Password is required';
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

    console.log('Attempting admin login with email:', this.adl.emailid);

    this.ad.login(this.adl.emailid, this.adl.password).subscribe({
      next: (data: any) => {
        this.isLoading = false;
        console.log('Admin login response:', data);

        if (data && Array.isArray(data) && data.length > 0) {
          this.successMessage = '✓ Admin login successful! Redirecting...';
          localStorage.setItem('aemailid', this.adl.emailid);
          localStorage.setItem('aname', data[0].name || 'Admin');
          
          // Redirect after 1 second
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 1000);
        } else {
          this.errorMessage = 'Invalid email or password. Please try again.';
        }
      },
      error: (err: any) => {
        this.isLoading = false;
        console.error('Admin login error:', err);
        
        if (err.status === 404) {
          this.errorMessage = 'Admin account not found.';
        } else if (err.status === 401 || err.status === 400) {
          this.errorMessage = 'Invalid email or password.';
        } else {
          this.errorMessage = 'Login failed. Please check your connection and try again.';
        }
      }
    });
  }
}