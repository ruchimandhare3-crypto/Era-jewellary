import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FeedbackService } from '../services/feedback.service';

@Component({
  selector: 'app-viewfeedback',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './viewfeedback.component.html',
  styleUrl: './viewfeedback.component.css'
})
export class ViewfeedbackComponent implements OnInit {
  feedbacks: any[] = [];
  isLoading = true;
  errorMessage = '';
  successMessage = '';
  totalFeedbacks = 0;
  averageRating = 0;

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit(): void {
    this.loadFeedbacks();
  }

  loadFeedbacks(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.feedbackService.getallemps().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.feedbacks = data;
          this.totalFeedbacks = data.length;
          this.calculateAverageRating();
          this.successMessage = `Loaded ${this.totalFeedbacks} feedback(s) successfully!`;
        } else {
          this.errorMessage = 'No feedback available';
          this.feedbacks = [];
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching feedbacks:', err);
        this.errorMessage = 'Failed to load feedbacks. Please try again.';
        this.isLoading = false;
      }
    });
  }

  calculateAverageRating(): void {
    if (this.feedbacks.length === 0) {
      this.averageRating = 0;
      return;
    }
    const sum = this.feedbacks.reduce((acc, fb) => acc + (fb.rating || 0), 0);
    this.averageRating = Math.round((sum / this.feedbacks.length) * 10) / 10;
  }

  getRatingStars(rating: number): string {
    const filled = '⭐'.repeat(Math.floor(rating));
    const empty = '☆'.repeat(5 - Math.floor(rating));
    return filled + empty;
  }

  deleteFeedback(feedbackId: any): void {
    if (confirm('Are you sure you want to delete this feedback?')) {
      this.feedbackService.del(feedbackId).subscribe({
        next: () => {
          this.feedbacks = this.feedbacks.filter(fb => fb.fid !== feedbackId);
          this.totalFeedbacks--;
          this.calculateAverageRating();
          this.successMessage = 'Feedback deleted successfully';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          console.error('Error deleting feedback:', err);
          this.errorMessage = 'Failed to delete feedback';
        }
      });
    }
  }

  retryLoadFeedbacks(): void {
    this.loadFeedbacks();
  }
}
