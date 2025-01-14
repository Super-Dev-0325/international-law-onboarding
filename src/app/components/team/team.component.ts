import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss']
})
export class TeamComponent {
  teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Senior Partner',
      specialization: 'Corporate Law',
      image: '👩‍💼'
    },
    {
      name: 'Michael Chen',
      role: 'Partner',
      specialization: 'Criminal Defense',
      image: '👨‍💼'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Partner',
      specialization: 'Family Law',
      image: '👩‍💼'
    },
    {
      name: 'David Thompson',
      role: 'Senior Associate',
      specialization: 'Real Estate Law',
      image: '👨‍💼'
    }
  ];
  
  constructor() {
    // Team component with attorney profiles
  }
}

