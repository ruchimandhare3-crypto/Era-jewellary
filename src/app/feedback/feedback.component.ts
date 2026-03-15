import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Feedback } from '../models/feedback';
import { FeedbackService } from '../services/feedback.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent {
  feed: Feedback = new Feedback();
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fs: FeedbackService) {}

  getRatingStars(rating: number): string {
    const filled = '⭐'.repeat(rating || 0);
    const empty = '☆'.repeat(5 - (rating || 0));
    return filled + empty;
  }

  submitdata() {
    // Validate rating and feedback
    if (!this.feed.rating) {
      alert('Please select a rating (1-5 stars)');
      return;
    }
    
    if (!this.feed.emailid || this.feed.emailid.trim() === '') {
      alert('Please enter your email address');
      return;
    }

    if (!this.feed.suggesion || this.feed.suggesion.trim() === '') {
      alert('Please enter your feedback/suggestions');
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.fs.addem(this.feed).subscribe(
      (data) => {
        if (data != null) {
          this.successMessage = '✓ Thank you! Your feedback has been submitted successfully.';
          alert('Your feedback has been submitted! Thank you for your feedback.');
          // Reset form
          this.feed = new Feedback();
          this.isSubmitting = false;
          // Clear success message after 3 seconds
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        }
      },
      (error) => {
        this.errorMessage = '✗ Failed to submit feedback. Please try again.';
        console.error('Error submitting feedback:', error);
        this.isSubmitting = false;
      }
    );
  }
}