import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { LoadingService } from './loading.service';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss'],
})
export class LoadingComponent implements OnInit {

  private readonly loadingService = inject(LoadingService);

  protected show = false;

  ngOnInit() {
    this.loadingService.loading$.subscribe((state) => (this.show = state));
  }
}
