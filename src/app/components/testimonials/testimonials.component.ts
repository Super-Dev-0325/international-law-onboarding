import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
  testimonials = [
    {
      quote: 'JusticeLaw provided exceptional legal representation during a complex corporate merger. Their expertise and professionalism were outstanding.',
      author: 'Robert Williams',
      position: 'CEO, TechCorp Industries',
      rating: 5
    },
    {
      quote: 'I am incredibly grateful for the support and guidance throughout my immigration case. They made the process smooth and stress-free.',
      author: 'Maria Garcia',
      position: 'Immigration Client',
      rating: 5
    },
    {
      quote: 'The team at JusticeLaw fought tirelessly for my rights. Their dedication and expertise resulted in a favorable outcome I never expected.',
      author: 'James Anderson',
      position: 'Criminal Defense Client',
      rating: 5
    }
  ];
}

