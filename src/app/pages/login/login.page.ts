import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { LoadingComponent } from 'src/app/shared/ui/loading/loading.component';
import { BannerService } from 'src/app/shared/ui/banner/banner.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { LoginResponse } from 'src/app/core/interfaces/login.model';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular/standalone'

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonicModule, CommonModule, ReactiveFormsModule, LoadingComponent],
})
export class LoginPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly bannerService = inject(BannerService);
  private readonly router = inject(Router);
  private readonly navCtrl = inject(NavController);

  protected loginForm!: FormGroup;

  constructor() {
    this.loginForm = this.formBuilder.group({
      documentType: ['CC', Validators.required],
      documentNumber: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    const activeElement = document.activeElement as HTMLElement;
    if (activeElement) activeElement.blur();

    const payload = {
      user: this.loginForm.get('documentNumber')?.value,
      password: this.loginForm.get('password')?.value,
    };

    this.authService.login(payload).subscribe({
      next: (response: LoginResponse) => {
        this.resetForm();

        if (response?.accessToken) {
          this.authService.setToken(response.accessToken);
          this.navCtrl.navigateRoot('/home');
        } else {
          this.bannerService.show(
            'error',
            'No se recibió el token de autenticación'
          );
        }
      },
      error: () => {
        this.bannerService.show('error', 'Error al iniciar sesión');
      },
    });
  }

  private resetForm() {
    this.loginForm.reset({
      documentType: 'CC',
      documentNumber: '',
      password: '',
    });
  }
}
