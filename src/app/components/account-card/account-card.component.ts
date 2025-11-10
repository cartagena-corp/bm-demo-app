import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-account-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './account-card.component.html',
  styleUrls: ['./account-card.component.scss'],
})
export class AccountCardComponent {
  @Input() type: 'cuenta' | 'credito' | 'cdt' = 'cuenta';

  @Input() title!: string;

  @Input() items: { label: string; value: string, secondary?: boolean }[] = [];
}
