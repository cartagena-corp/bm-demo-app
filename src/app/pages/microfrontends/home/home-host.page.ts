import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  inject,
} from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';
import { IframeMessageService } from 'src/app/core/services/iframe-message.service';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-home-host',
  standalone: true,
  template: `
    <ion-content>
      <iframe #iframeRef [src]="safeUrl" (load)="onIframeLoad()"></iframe>
    </ion-content>
  `,
  styleUrls: ['./home-host.page.scss'],
  imports: [IonicModule],
})
export class HomeHostPage implements AfterViewInit {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly iframeMessageService = inject(IframeMessageService);
  private readonly authService = inject(AuthService);

  @ViewChild('iframeRef', { static: true })
  iframeRef!: ElementRef<HTMLIFrameElement>;

  protected safeUrl: SafeResourceUrl;

  constructor() {
    this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      environment.microfrontends.home
    );
  }

  ngAfterViewInit() {
    this.iframeMessageService.setIframe('home', this.iframeRef.nativeElement);
  }

  onIframeLoad() {
    const token = this.authService.getToken();
    if (token) {
      this.iframeMessageService.sendToken('home', token);
    }
  }
}
