import { Component } from '@angular/core';
import { Register } from '../models/register';
import { FormsModule } from '@angular/forms';
import { RegisterService } from '../services/register.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  reg: Register = new Register();
  isSubmitting = false;

  constructor(private registerService: RegisterService, private router: Router) {}

  submitdata(): void {
    if (this.isSubmitting) return;
    
    this.isSubmitting = true;
    this.registerService.addem(this.reg).subscribe({
      next: (data) => {
        if (data != null) {
          alert('Registration successful! Please login with your credentials.');
          this.router.navigate(['/log']);
        }
      },
      error: (error) => {
        alert('Registration failed. Please try again.');
        this.isSubmitting = false;
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }
}