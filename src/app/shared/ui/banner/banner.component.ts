import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BannerService, BannerData } from './banner.service';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss'],
})
export class BannerComponent implements OnInit {
  private readonly bannerService = inject(BannerService);

  protected banner: BannerData = {
    show: false,
    type: 'info',
    message: '',
    duration: 3000,
  };
  protected visible = false;

  ngOnInit(): void {
    this.bannerService.bannerState$.subscribe((state) => {
      this.banner = state;
      if (state.show) {
        this.visible = true;
        setTimeout(() => {
          this.visible = false;
          this.bannerService.hide();
        }, state.duration);
      }
    });
  }

  get bannerClass() {
    return {
      'banner--success': this.banner.type === 'success',
      'banner--error': this.banner.type === 'error',
      'banner--info': this.banner.type === 'info',
    };
  }
}
