import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface BannerData {
  show: boolean;
  type: 'success' | 'error' | 'info';
  message: string;
  duration: number;
}

@Injectable({ providedIn: 'root' })
export class BannerService {
  private readonly _bannerState = new BehaviorSubject<BannerData>({
    show: false,
    type: 'info',
    message: '',
    duration: 3000,
  });

  readonly bannerState$ = this._bannerState.asObservable();

  show(type: 'success' | 'error' | 'info', message: string, duration = 3000) {
    this._bannerState.next({ show: true, type, message, duration });
  }

  hide() {
    this._bannerState.next({ ...this._bannerState.value, show: false });
  }
}
