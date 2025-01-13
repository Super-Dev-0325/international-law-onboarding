import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services = [
    {
      icon: '⚖️',
      title: 'Corporate Law',
      description: 'Comprehensive legal services for businesses, including contracts, compliance, mergers, and acquisitions.'
    },
    {
      icon: '🏛️',
      title: 'Criminal Defense',
      description: 'Experienced defense attorneys dedicated to protecting your rights and achieving the best possible outcomes.'
    },
    {
      icon: '📋',
      title: 'Family Law',
      description: 'Sensitive and professional handling of divorce, custody, adoption, and other family legal matters.'
    },
    {
      icon: '💼',
      title: 'Real Estate Law',
      description: 'Expert guidance for property transactions, disputes, zoning issues, and real estate investments.'
    },
    {
      icon: '📄',
      title: 'Immigration Law',
      description: 'Assistance with visas, green cards, citizenship, and other immigration-related legal matters.'
    },
    {
      icon: '🔒',
      title: 'Intellectual Property',
      description: 'Protection and enforcement of patents, trademarks, copyrights, and trade secrets.'
    }
  ];
  
  constructor() {
    // Services component initialized
  }
}

