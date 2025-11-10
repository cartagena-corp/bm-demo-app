import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BannerService } from 'src/app/shared/ui/banner/banner.service';
import { BannerComponent } from 'src/app/shared/ui/banner/banner.component';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, IonicModule, BannerComponent],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent {
  private readonly bannerService = inject(BannerService);

  @Input() type!: 'cuenta' | 'credito' | 'cdt';
  @Input() title!: string;
  @Input() number!: string;
  @Input() items!: { label: string; value: string; secondary?: boolean }[];

  get strokeColor(): string {
    switch (this.type) {
      case 'credito':
        return '#B5121B';
      case 'cdt':
        return '#838383';
      default:
        return '#F48E1C';
    }
  }

  async copyNumber() {
    try {
      await navigator.clipboard.writeText(this.number);
      this.bannerService.show('info', 'Número de cuenta copiado');
    } catch (err) {
      console.error('Error al copiar número:', err);
      this.bannerService.show('error', 'No se pudo copiar el número de cuenta');
    }
  }
}
