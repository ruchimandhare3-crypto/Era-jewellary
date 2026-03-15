import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './index.component.html',
   styleUrls: ['./index.component.css'] 
})
export class HomeComponent {
  currentSlide = 0;
  
  carouselItems = [
    {
      image: 'assets/tool1.jpg',
      title: 'Premium Diamond Collections',
      description: 'Exquisite diamond pieces for your special moments'
    },
    {
      image: 'assets/tool2.jpg',
      title: 'Elegant Gold Designs',
      description: 'Timeless gold jewelry crafted with precision'
    },
    {
      image: 'assets/bench.jpg',
      title: 'Silver Elegance',
      description: 'Stunning silver pieces for every occasion'
    }
  ];

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.carouselItems.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.carouselItems.length) % this.carouselItems.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}
