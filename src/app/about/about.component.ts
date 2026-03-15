import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  
  teamMembers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      position: 'Founder & CEO',
      description: 'With 20+ years of experience in jewelry design and business',
      image: '👔'
    },
    {
      id: 2,
      name: 'Priya Singh',
      position: 'Head Designer',
      description: 'Expert in contemporary and traditional jewelry designs',
      image: '💎'
    },
    {
      id: 3,
      name: 'Vikram Patel',
      position: 'Quality Manager',
      description: 'Ensures every piece meets our high quality standards',
      image: '✓'
    },
    {
      id: 4,
      name: 'Anjali Sharma',
      position: 'Customer Service Manager',
      description: 'Dedicated to providing exceptional customer experience',
      image: '🤝'
    }
  ];

  values = [
    {
      icon: '✨',
      title: 'Quality',
      description: 'We ensure every piece of jewelry meets the highest standards of craftsmanship'
    },
    {
      icon: '💯',
      title: 'Authenticity',
      description: 'All our products come with proper certifications and guarantees'
    },
    {
      icon: '💰',
      title: 'Affordability',
      description: 'Premium quality jewelry at competitive and fair prices'
    },
    {
      icon: '🎁',
      title: 'Customer Care',
      description: 'We prioritize customer satisfaction in every interaction'
    }
  ];

  milestones = [
    { year: '2010', event: 'Jewelry J-Wellary Founded' },
    { year: '2014', event: 'Opened 5 Physical Stores' },
    { year: '2018', event: 'Launched Online Store' },
    { year: '2022', event: 'Reached 100,000+ Happy Customers' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
