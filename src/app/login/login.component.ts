import { Component } from '@angular/core';
import { RegisterService } from '../services/register.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  reg: any = {
    emailid: '',
    password: ''
  };
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(private rs: RegisterService, private router: Router) { }

  submitdata() {
    // Clear previous messages
    this.errorMessage = '';
    this.successMessage = '';

    // Validate inputs
    if (!this.reg.emailid || !this.reg.password) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.reg.emailid)) {
      this.errorMessage = 'Please enter a valid email address';
      return;
    }

    this.isLoading = true;

    console.log('Attempting login with email:', this.reg.emailid);
    
    this.rs.login(this.reg.emailid, this.reg.password).subscribe(
      (data: any) => {
        this.isLoading = false;
        console.log('Login response:', data);

        if (data && Array.isArray(data) && data.length > 0) {
          // Login successful
          this.successMessage = 'Login successful! Redirecting...';
          localStorage.setItem('semailid', this.reg.emailid);
          localStorage.setItem('sname', data[0].name || 'User');
          
          // Redirect after a short delay
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 1000);
        } else {
          this.errorMessage = 'Invalid email or password. Please try again.';
        }
      },
      (error: any) => {
        this.isLoading = false;
        console.error('Login error:', error);
        
        if (error.status === 404) {
          this.errorMessage = 'User not found. Please register first.';
        } else if (error.status === 401 || error.status === 400) {
          this.errorMessage = 'Invalid email or password.';
        } else {
          this.errorMessage = 'Login failed. Please check your connection and try again.';
        }
      }
    );
  }
}
